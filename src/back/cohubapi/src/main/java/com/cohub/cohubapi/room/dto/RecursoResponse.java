package com.cohub.cohubapi.room.dto;

import java.math.BigDecimal;
import java.util.UUID;

public record RecursoResponse(
        UUID id,
        String nome,
        Integer quantidade,
        BigDecimal valor
) {
}
