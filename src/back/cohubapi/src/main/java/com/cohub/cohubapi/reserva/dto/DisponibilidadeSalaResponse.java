package com.cohub.cohubapi.reserva.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public record DisponibilidadeSalaResponse(
        UUID salaId,
        String salaNome,
        LocalDateTime inicioAt,
        LocalDateTime fimAt,
        boolean disponivel
) {
}

