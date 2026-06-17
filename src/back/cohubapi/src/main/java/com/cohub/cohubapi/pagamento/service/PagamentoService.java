package com.cohub.cohubapi.pagamento.service;

import com.cohub.cohubapi.common.exception.BadRequestException;
import com.cohub.cohubapi.pagamento.dto.PagamentoCreateRequest;
import com.cohub.cohubapi.pagamento.dto.PagamentoResponse;
import com.cohub.cohubapi.pagamento.entity.MetodoPagamento;
import com.cohub.cohubapi.pagamento.entity.Pagamento;
import com.cohub.cohubapi.pagamento.mapper.PagamentoMapper;
import com.cohub.cohubapi.pagamento.repository.PagamentoRepository;
import com.cohub.cohubapi.reserva.entity.Reserva;
import com.cohub.cohubapi.reserva.entity.ReservaStatus;
import com.cohub.cohubapi.reserva.repository.ReservaRepository;
import org.springframework.stereotype.Service;
import java.util.UUID;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PagamentoService {

    private final PagamentoRepository pagamentoRepository;
    private final ReservaRepository reservaRepository;

    public PagamentoService(PagamentoRepository pagamentoRepository, ReservaRepository reservaRepository) {
        this.pagamentoRepository = pagamentoRepository;
        this.reservaRepository = reservaRepository;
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

    private MetodoPagamento parseMetodo(String metodo) {
        try {
            return MetodoPagamento.valueOf(metodo.trim().toUpperCase());
        } catch (IllegalArgumentException exception) {
            throw new BadRequestException("Metodo de pagamento invalido: " + metodo);
        }
    }
}
