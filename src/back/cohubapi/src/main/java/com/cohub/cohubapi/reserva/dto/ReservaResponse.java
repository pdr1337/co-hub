package com.cohub.cohubapi.reserva.dto;

import com.cohub.cohubapi.reserva.entity.ReservaStatus;

import com.cohub.cohubapi.pendencia.dto.PendenciaResponse;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public record ReservaResponse(
        UUID id,
        UUID clienteId,
        String clienteNome,
        UUID salaId,
        String salaNome,
        String rua,
        String bairro,
        String cidade,
        BigDecimal valorHora,
        LocalDateTime inicioAt,
        LocalDateTime fimAt,
        ReservaStatus status,
        List<ReservaRecursoResponse> recursosSelecionados,
        List<PendenciaResponse> pendencias
) {
}
