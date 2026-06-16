package com.cohub.cohubapi.room.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public record RecursoCreateRequest(
        @NotBlank(message = "Nome do recurso e obrigatorio.")
        @Size(max = 100, message = "Nome do recurso deve ter no maximo 100 caracteres.")
        String nome,

        @NotNull(message = "Quantidade do recurso e obrigatoria.")
        @Min(value = 1, message = "Quantidade do recurso deve ser maior que zero.")
        Integer quantidade,

        @NotNull(message = "Valor do recurso e obrigatorio.")
        @DecimalMin(value = "0.00", inclusive = true, message = "Valor do recurso nao pode ser negativo.")
        BigDecimal valor
) {
}
