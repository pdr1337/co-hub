package com.cohub.cohubapi.pagamento.service;

import com.cohub.cohubapi.pagamento.dto.CheckoutBrickPagamentoRequest;
import com.cohub.cohubapi.pagamento.dto.PagamentoResponse;
import com.cohub.cohubapi.pagamento.entity.MetodoPagamento;
import com.cohub.cohubapi.pagamento.entity.Pagamento;
import com.cohub.cohubapi.pagamento.gateway.MercadoPagoClient;
import com.cohub.cohubapi.pagamento.gateway.MercadoPagoPaymentRequest;
import com.cohub.cohubapi.pagamento.gateway.MercadoPagoPaymentResponse;
import com.cohub.cohubapi.pagamento.repository.PagamentoRepository;
import com.cohub.cohubapi.reserva.entity.Reserva;
import com.cohub.cohubapi.reserva.entity.ReservaStatus;
import com.cohub.cohubapi.reserva.repository.ReservaRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class PagamentoServiceTest {

    @Mock
    private PagamentoRepository pagamentoRepository;

    @Mock
    private ReservaRepository reservaRepository;

    @Mock
    private MercadoPagoClient mercadoPagoClient;

    @InjectMocks
    private PagamentoService pagamentoService;

    @Test
    void shouldCreateApprovedCardPaymentFromCheckoutBrick() {
        String reservaId = UUID.randomUUID().toString();
        Reserva reserva = new Reserva();
        reserva.setId(UUID.fromString(reservaId));
        reserva.setStatus(ReservaStatus.CONFIRMADA);

        CheckoutBrickPagamentoRequest request = new CheckoutBrickPagamentoRequest(
                "tok_test",
                "visa",
                "123",
                3,
                new BigDecimal("199.90"),
                "Checkout reserva sala",
                reservaId,
                new CheckoutBrickPagamentoRequest.PayerRequest(
                        "buyer@test.com",
                        "Buyer",
                        "Test",
                        new CheckoutBrickPagamentoRequest.AddressRequest(
                                "30110-000",
                                "MG",
                                "Belo Horizonte",
                                "Centro",
                                "Rua A",
                                "123"
                        ),
                        new CheckoutBrickPagamentoRequest.IdentificationRequest("CPF", "12345678909")
                )
        );

        when(reservaRepository.findById(UUID.fromString(reservaId))).thenReturn(Optional.of(reserva));
        when(mercadoPagoClient.createPayment(any(MercadoPagoPaymentRequest.class))).thenReturn(
                new MercadoPagoPaymentResponse(
                        "987654321",
                        "approved",
                        "accredited",
                        "visa",
                        "credit_card",
                        null,
                        null
                )
        );
        when(pagamentoRepository.save(any(Pagamento.class))).thenAnswer(invocation -> invocation.getArgument(0));

        PagamentoResponse response = pagamentoService.registrarCheckoutBrick(request);

        ArgumentCaptor<MercadoPagoPaymentRequest> gatewayCaptor = ArgumentCaptor.forClass(MercadoPagoPaymentRequest.class);
        verify(mercadoPagoClient).createPayment(gatewayCaptor.capture());
        assertEquals("tok_test", gatewayCaptor.getValue().token());
        assertEquals("visa", gatewayCaptor.getValue().paymentMethodId());
        assertEquals(new BigDecimal("199.90"), gatewayCaptor.getValue().transactionAmount());
        assertEquals("buyer@test.com", gatewayCaptor.getValue().payer().email());

        ArgumentCaptor<Pagamento> pagamentoCaptor = ArgumentCaptor.forClass(Pagamento.class);
        verify(pagamentoRepository).save(pagamentoCaptor.capture());
        Pagamento saved = pagamentoCaptor.getValue();
        assertEquals(MetodoPagamento.CARTAO, saved.getMetodo());
        assertEquals("APPROVED", saved.getStatus());
        assertEquals("accredited", saved.getStatusDetail());
        assertEquals("987654321", saved.getMercadoPagoPaymentId());
        assertEquals("visa", saved.getPaymentMethodId());
        assertEquals("credit_card", saved.getPaymentTypeId());

        assertEquals("APPROVED", response.status());
        assertEquals("accredited", response.statusDetail());
        assertEquals("987654321", response.mercadoPagoPaymentId());
        assertEquals("visa", response.paymentMethodId());
        assertNull(response.pixQrCode());
        assertEquals(ReservaStatus.ENCERRADA, reserva.getStatus());
        verify(reservaRepository).save(reserva);
    }

    @Test
    void shouldKeepReservaOpenAndReturnPixDataWhenPaymentIsPending() {
        String reservaId = UUID.randomUUID().toString();
        Reserva reserva = new Reserva();
        reserva.setId(UUID.fromString(reservaId));
        reserva.setStatus(ReservaStatus.CONFIRMADA);

        CheckoutBrickPagamentoRequest request = new CheckoutBrickPagamentoRequest(
                null,
                "pix",
                null,
                null,
                new BigDecimal("75.00"),
                "Checkout reserva sala",
                reservaId,
                new CheckoutBrickPagamentoRequest.PayerRequest(
                        "buyer@test.com",
                        "Buyer",
                        "Pix",
                        new CheckoutBrickPagamentoRequest.AddressRequest(
                                "30110-000",
                                "MG",
                                "Belo Horizonte",
                                "Centro",
                                "Rua A",
                                "123"
                        ),
                        new CheckoutBrickPagamentoRequest.IdentificationRequest("CPF", "12345678909")
                )
        );

        when(mercadoPagoClient.createPayment(any(MercadoPagoPaymentRequest.class))).thenReturn(
                new MercadoPagoPaymentResponse(
                        "555666777",
                        "pending",
                        "pending_waiting_transfer",
                        "pix",
                        "bank_transfer",
                        "000201010212",
                        "data:image/png;base64,AAA"
                )
        );
        when(pagamentoRepository.save(any(Pagamento.class))).thenAnswer(invocation -> invocation.getArgument(0));

        PagamentoResponse response = pagamentoService.registrarCheckoutBrick(request);

        assertEquals("PENDING", response.status());
        assertEquals("000201010212", response.pixQrCode());
        assertEquals("data:image/png;base64,AAA", response.pixQrCodeBase64());
        assertEquals(ReservaStatus.CONFIRMADA, reserva.getStatus());
        verify(reservaRepository, never()).save(reserva);
    }
}
