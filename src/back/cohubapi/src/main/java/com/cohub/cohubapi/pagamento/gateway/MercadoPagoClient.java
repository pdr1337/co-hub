package com.cohub.cohubapi.pagamento.gateway;

public interface MercadoPagoClient {

    MercadoPagoPaymentResponse createPayment(MercadoPagoPaymentRequest request);
}
