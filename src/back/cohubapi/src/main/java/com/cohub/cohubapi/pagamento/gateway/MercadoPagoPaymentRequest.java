package com.cohub.cohubapi.pagamento.gateway;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.math.BigDecimal;

public record MercadoPagoPaymentRequest(
        String token,
        @JsonProperty("payment_method_id")
        String paymentMethodId,
        @JsonProperty("issuer_id")
        String issuerId,
        Integer installments,
        @JsonProperty("transaction_amount")
        BigDecimal transactionAmount,
        String description,
        @JsonProperty("external_reference")
        String externalReference,
        Payer payer
) {
    public record Payer(
            String email,
            @JsonProperty("first_name")
            String firstName,
            @JsonProperty("last_name")
            String lastName,
            Address address,
            Identification identification
    ) {
    }

    public record Address(
            @JsonProperty("zip_code")
            String zipCode,
            @JsonProperty("federal_unit")
            String federalUnit,
            String city,
            String neighborhood,
            @JsonProperty("street_name")
            String streetName,
            @JsonProperty("street_number")
            String streetNumber
    ) {
    }

    public record Identification(
            String type,
            String number
    ) {
    }
}
