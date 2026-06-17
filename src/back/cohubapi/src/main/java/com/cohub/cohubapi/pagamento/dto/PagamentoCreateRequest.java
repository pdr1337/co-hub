package com.cohub.cohubapi.pagamento.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

public record PagamentoCreateRequest(
        @NotBlank(message = "Metodo de pagamento e obrigatorio.")
        String metodo,

        @NotNull(message = "Valor e obrigatorio.")
        @DecimalMin(value = "0.01", message = "Valor deve ser maior que zero.")
        BigDecimal valor,

        // reservaId e opcional: a integracao com reservas sera feita em outra tarefa.
        String reservaId
) {
}
