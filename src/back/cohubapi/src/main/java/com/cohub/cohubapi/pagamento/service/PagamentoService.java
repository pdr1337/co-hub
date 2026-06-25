package com.cohub.cohubapi.pagamento.service;

import com.cohub.cohubapi.common.exception.BadRequestException;
import com.cohub.cohubapi.pagamento.dto.CheckoutBrickPagamentoRequest;
import com.cohub.cohubapi.pagamento.dto.PagamentoCreateRequest;
import com.cohub.cohubapi.pagamento.dto.PagamentoResponse;
import com.cohub.cohubapi.pagamento.entity.MetodoPagamento;
import com.cohub.cohubapi.pagamento.entity.Pagamento;
import com.cohub.cohubapi.pagamento.gateway.MercadoPagoClient;
import com.cohub.cohubapi.pagamento.gateway.MercadoPagoPaymentRequest;
import com.cohub.cohubapi.pagamento.gateway.MercadoPagoPaymentResponse;
import com.cohub.cohubapi.pagamento.mapper.PagamentoMapper;
import com.cohub.cohubapi.pagamento.repository.PagamentoRepository;
import com.cohub.cohubapi.reserva.entity.ReservaStatus;
import com.cohub.cohubapi.reserva.repository.ReservaRepository;
import org.springframework.stereotype.Service;
import java.util.UUID;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PagamentoService {

    private final PagamentoRepository pagamentoRepository;
    private final ReservaRepository reservaRepository;
    private final MercadoPagoClient mercadoPagoClient;

    public PagamentoService(
            PagamentoRepository pagamentoRepository,
            ReservaRepository reservaRepository,
            MercadoPagoClient mercadoPagoClient
    ) {
        this.pagamentoRepository = pagamentoRepository;
        this.reservaRepository = reservaRepository;
        this.mercadoPagoClient = mercadoPagoClient;
    }

    @Transactional
    public PagamentoResponse registrar(PagamentoCreateRequest request) {
        Pagamento pagamento = new Pagamento();
        pagamento.setMetodo(parseMetodo(request.metodo()));
        pagamento.setValor(request.valor());
        pagamento.setReservaId(request.reservaId());
        
        if (request.reservaId() != null && !request.reservaId().isBlank()) {
            reservaRepository.findById(UUID.fromString(request.reservaId()))
                .ifPresent(reserva -> {
                    reserva.setStatus(ReservaStatus.ENCERRADA);
                    reservaRepository.save(reserva);
                });
        }
        
        // status permanece "PENDENTE" (valor inicial definido na entidade)

        Pagamento saved = pagamentoRepository.save(pagamento);
        return PagamentoMapper.toResponse(saved);
    }

    @Transactional
    public PagamentoResponse registrarCheckoutBrick(CheckoutBrickPagamentoRequest request) {
        MercadoPagoPaymentResponse mercadoPagoResponse = mercadoPagoClient.createPayment(
                new MercadoPagoPaymentRequest(
                        request.token(),
                        request.paymentMethodId(),
                        request.issuerId(),
                        request.installments(),
                        request.transactionAmount(),
                        request.description(),
                        request.reservaId(),
                        new MercadoPagoPaymentRequest.Payer(
                                request.payer().email(),
                                request.payer().firstName(),
                                request.payer().lastName(),
                                request.payer().address() == null ? null : new MercadoPagoPaymentRequest.Address(
                                        request.payer().address().zipCode(),
                                        request.payer().address().federalUnit(),
                                        request.payer().address().city(),
                                        request.payer().address().neighborhood(),
                                        request.payer().address().streetName(),
                                        request.payer().address().streetNumber()
                                ),
                                new MercadoPagoPaymentRequest.Identification(
                                        request.payer().identification().type(),
                                        request.payer().identification().number()
                                )
                        )
                )
        );

        Pagamento pagamento = new Pagamento();
        pagamento.setMetodo(parseMetodoGateway(mercadoPagoResponse.paymentMethodId(), mercadoPagoResponse.paymentTypeId()));
        pagamento.setValor(request.transactionAmount());
        pagamento.setReservaId(request.reservaId());
        pagamento.setStatus(normalizeStatus(mercadoPagoResponse.status()));
        pagamento.setStatusDetail(mercadoPagoResponse.statusDetail());
        pagamento.setMercadoPagoPaymentId(mercadoPagoResponse.id());
        pagamento.setPaymentMethodId(mercadoPagoResponse.paymentMethodId());
        pagamento.setPaymentTypeId(mercadoPagoResponse.paymentTypeId());
        pagamento.setPixQrCode(mercadoPagoResponse.pixQrCode());
        pagamento.setPixQrCodeBase64(mercadoPagoResponse.pixQrCodeBase64());

        if ("APPROVED".equals(pagamento.getStatus()) && request.reservaId() != null && !request.reservaId().isBlank()) {
            reservaRepository.findById(UUID.fromString(request.reservaId()))
                    .ifPresent(reserva -> {
                        reserva.setStatus(ReservaStatus.ENCERRADA);
                        reservaRepository.save(reserva);
                    });
        }

        Pagamento saved = pagamentoRepository.save(pagamento);
        return PagamentoMapper.toResponse(saved);
    }

    private MetodoPagamento parseMetodo(String metodo) {
        try {
            return MetodoPagamento.valueOf(metodo.trim().toUpperCase());
        } catch (IllegalArgumentException exception) {
            throw new BadRequestException("Metodo de pagamento invalido: " + metodo);
        }
    }

    private MetodoPagamento parseMetodoGateway(String paymentMethodId, String paymentTypeId) {
        if ("pix".equalsIgnoreCase(paymentMethodId) || "bank_transfer".equalsIgnoreCase(paymentTypeId)) {
            return MetodoPagamento.PIX;
        }
        return MetodoPagamento.CARTAO;
    }

    private String normalizeStatus(String status) {
        if (status == null || status.isBlank()) {
            return "PENDENTE";
        }
        return status.trim().toUpperCase();
    }
}
