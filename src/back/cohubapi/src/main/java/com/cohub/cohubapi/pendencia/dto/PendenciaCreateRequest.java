package com.cohub.cohubapi.pendencia.dto;

import jakarta.validation.constraints.NotBlank;

import java.math.BigDecimal;

public record PendenciaCreateRequest(
        @NotBlank(message = "Cliente e obrigatorio.")
        String cliente,

        @NotBlank(message = "Descricao da pendencia e obrigatoria.")
        String descricao,

        // Campos opcionais: servicos e valor adicional podem nao existir.
        String servicosContratados,

        BigDecimal valorAdicional,

        // reservaId e opcional: a integracao com reservas sera feita em outra tarefa.
        String reservaId
) {
}
