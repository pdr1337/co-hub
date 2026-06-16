package com.cohub.cohubapi.reserva.dto;

import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public record ConfirmarReservaRequest(
        @NotNull(message = "Cliente e obrigatorio.")
        UUID clienteId,

        @NotNull(message = "Sala e obrigatoria.")
        UUID salaId,

        @NotNull(message = "Inicio da reserva e obrigatorio.")
        LocalDateTime inicioAt,

        @NotNull(message = "Fim da reserva e obrigatorio.")
        LocalDateTime fimAt,

        List<UUID> recursoIds
) {
}
