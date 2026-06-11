package com.cohub.cohubapi.reserva.mapper;

import com.cohub.cohubapi.reserva.dto.ReservaResponse;
import com.cohub.cohubapi.reserva.entity.Reserva;

public final class ReservaMapper {

    private ReservaMapper() {
    }

    public static ReservaResponse toResponse(Reserva reserva) {
        return new ReservaResponse(
                reserva.getId(),
                reserva.getCliente().getId(),
                reserva.getCliente().getNome(),
                reserva.getSala().getId(),
                reserva.getSala().getNome(),
                reserva.getInicioAt(),
                reserva.getFimAt(),
                reserva.getStatus()
        );
    }
}

