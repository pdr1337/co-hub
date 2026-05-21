package com.cohub.cohubapi.room.dto;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

public record RoomResponse(
        UUID id,
        UUID donoId,
        String donoNome,
        String nome,
        Integer capacidade,
        String tipo,
        String ruaComplemento,
        String bairro,
        String cidade,
        BigDecimal valorHora,
        String imagemSalaUrl,
        String mapaUrl,
        List<RecursoResponse> recursos
) {
}
