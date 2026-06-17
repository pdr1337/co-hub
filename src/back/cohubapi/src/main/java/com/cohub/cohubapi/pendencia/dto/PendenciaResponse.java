package com.cohub.cohubapi.pendencia.dto;

import java.math.BigDecimal;
import java.util.UUID;

public record PendenciaResponse(
        UUID id,
        String reservaId,
        String cliente,
        String descricao,
        String servicosContratados,
        BigDecimal valorAdicional
) {
}
