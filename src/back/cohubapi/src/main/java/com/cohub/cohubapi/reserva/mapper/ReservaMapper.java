package com.cohub.cohubapi.reserva.mapper;

import com.cohub.cohubapi.reserva.dto.ReservaResponse;
import com.cohub.cohubapi.reserva.dto.ReservaRecursoResponse;
import com.cohub.cohubapi.reserva.entity.Reserva;
import com.cohub.cohubapi.reserva.entity.ReservaRecurso;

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
                reserva.getSala().getRua(),
                reserva.getSala().getBairro(),
                reserva.getSala().getCidade(),
                reserva.getSala().getValorHora(),
                reserva.getInicioAt(),
                reserva.getFimAt(),
                reserva.getStatus(),
                reserva.getRecursosSelecionados()
                        .stream()
                        .map(ReservaMapper::toResourceResponse)
                        .toList()
        );
    }

    private static ReservaRecursoResponse toResourceResponse(ReservaRecurso recurso) {
        return new ReservaRecursoResponse(
                recurso.getRecurso().getId(),
                recurso.getNome(),
                recurso.getQuantidade(),
                recurso.getValor()
        );
    }
}
