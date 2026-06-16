package com.cohub.cohubapi.room.mapper;

import com.cohub.cohubapi.room.dto.RecursoResponse;
import com.cohub.cohubapi.room.dto.RoomResponse;
import com.cohub.cohubapi.room.entity.Recurso;
import com.cohub.cohubapi.room.entity.Sala;

import java.util.List;

public final class RoomMapper {

    private RoomMapper() {
    }

    public static RoomResponse toSummaryResponse(Sala sala) {
        return toResponse(sala, List.of());
    }

    public static RoomResponse toDetailedResponse(Sala sala) {
        List<RecursoResponse> recursos = sala.getRecursos()
                .stream()
                .map(RoomMapper::toResourceResponse)
                .toList();
        return toResponse(sala, recursos);
    }

    private static RoomResponse toResponse(Sala sala, List<RecursoResponse> recursos) {
        return new RoomResponse(
                sala.getId(),
                sala.getDono().getId(),
                sala.getDono().getNome(),
                sala.getNome(),
                sala.getCapacidade(),
                sala.getTipo(),
                sala.getRua(),
                sala.getBairro(),
                sala.getCidade(),
                sala.getValorHora(),
                sala.getImagemSalaUrl(),
                sala.getMapaUrl(),
                recursos
        );
    }

    private static RecursoResponse toResourceResponse(Recurso recurso) {
        return new RecursoResponse(
                recurso.getId(),
                recurso.getNome(),
                recurso.getQuantidade(),
                recurso.getValor()
        );
    }
}
