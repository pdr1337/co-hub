package com.cohub.cohubapi.pagamento.dto;

import java.math.BigDecimal;
import java.util.UUID;

public record PagamentoResponse(
        UUID id,
        Long reservaId,
        String metodo,
        BigDecimal valor,
        String status
) {
}
