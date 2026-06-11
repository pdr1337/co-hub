package com.cohub.cohubapi.reserva.dto;

import com.cohub.cohubapi.reserva.entity.ReservaStatus;

import java.time.LocalDateTime;
import java.util.UUID;

public record ReservaResponse(
        UUID id,
        UUID clienteId,
        String clienteNome,
        UUID salaId,
        String salaNome,
        LocalDateTime inicioAt,
        LocalDateTime fimAt,
        ReservaStatus status
) {
}

