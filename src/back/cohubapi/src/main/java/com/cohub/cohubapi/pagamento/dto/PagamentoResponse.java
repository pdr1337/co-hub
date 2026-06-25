package com.cohub.cohubapi.pagamento.dto;

import java.math.BigDecimal;
import java.util.UUID;

public record PagamentoResponse(
        UUID id,
        String mercadoPagoPaymentId,
        String reservaId,
        String metodo,
        BigDecimal valor,
        String status,
        String statusDetail,
        String paymentMethodId,
        String paymentTypeId,
        String pixQrCode,
        String pixQrCodeBase64
) {
}
