package com.cohub.cohubapi.reserva.dto;

import java.math.BigDecimal;
import java.util.UUID;

public record ReservaRecursoResponse(
        UUID recursoId,
        String nome,
        Integer quantidade,
        BigDecimal valor
) {
}
