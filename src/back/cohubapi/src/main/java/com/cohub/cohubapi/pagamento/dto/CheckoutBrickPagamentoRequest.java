package com.cohub.cohubapi.pagamento.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

public record CheckoutBrickPagamentoRequest(
        String token,
        @NotBlank(message = "paymentMethodId e obrigatorio.")
        String paymentMethodId,
        String issuerId,
        Integer installments,
        @NotNull(message = "transactionAmount e obrigatorio.")
        @DecimalMin(value = "0.01", message = "transactionAmount deve ser maior que zero.")
        BigDecimal transactionAmount,
        @NotBlank(message = "description e obrigatorio.")
        String description,
        String reservaId,
        @NotNull(message = "payer e obrigatorio.")
        @Valid
        PayerRequest payer
) {
    public record PayerRequest(
            @NotBlank(message = "payer.email e obrigatorio.")
            @Email(message = "payer.email invalido.")
            String email,
            String firstName,
            String lastName,
            @Valid
            AddressRequest address,
            @NotNull(message = "payer.identification e obrigatorio.")
            @Valid
            IdentificationRequest identification
    ) {
    }

    public record AddressRequest(
            String zipCode,
            String federalUnit,
            String city,
            String neighborhood,
            String streetName,
            String streetNumber
    ) {
    }

    public record IdentificationRequest(
            @NotBlank(message = "payer.identification.type e obrigatorio.")
            String type,
            @NotBlank(message = "payer.identification.number e obrigatorio.")
            String number
    ) {
    }
}
