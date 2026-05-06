package com.cohub.cohubapi.room.mapper;

import com.cohub.cohubapi.room.dto.RoomResponse;
import com.cohub.cohubapi.room.entity.Sala;

public final class RoomMapper {

    private RoomMapper() {
    }

    public static RoomResponse toResponse(Sala sala) {
        return new RoomResponse(
                sala.getId(),
                sala.getNome(),
                sala.getCapacidade(),
                sala.getTipo(),
                sala.getRua(),
                sala.getBairro(),
                sala.getCidade(),
                sala.getValorHora()
        );
    }
}
