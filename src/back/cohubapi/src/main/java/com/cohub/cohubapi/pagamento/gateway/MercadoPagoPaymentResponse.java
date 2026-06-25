package com.cohub.cohubapi.pagamento.gateway;

public record MercadoPagoPaymentResponse(
        String id,
        String status,
        String statusDetail,
        String paymentMethodId,
        String paymentTypeId,
        String pixQrCode,
        String pixQrCodeBase64
) {
}
