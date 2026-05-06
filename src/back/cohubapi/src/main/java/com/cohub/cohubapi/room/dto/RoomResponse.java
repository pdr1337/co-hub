package com.cohub.cohubapi.room.dto;

import java.math.BigDecimal;
import java.util.UUID;

public record RoomResponse(
        UUID id,
        String nome,
        Integer capacidade,
        String tipo,
        String rua,
        String bairro,
        String cidade,
        BigDecimal valorHora
) {
}
