package com.cohub.cohubapi.reserva.dto;

import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record SelecionarSalaRequest(
        @NotNull(message = "Cliente e obrigatorio.")
        UUID clienteId,

        @NotNull(message = "Sala e obrigatoria.")
        UUID salaId
) {
}

