package com.cohub.cohubapi.reserva.mapper;

import com.cohub.cohubapi.pendencia.dto.PendenciaResponse;
import com.cohub.cohubapi.reserva.dto.ReservaResponse;
import com.cohub.cohubapi.reserva.dto.ReservaRecursoResponse;
import com.cohub.cohubapi.reserva.entity.Reserva;
import com.cohub.cohubapi.reserva.entity.ReservaRecurso;

import java.util.List;

public final class ReservaMapper {

    private ReservaMapper() {
    }

    public static ReservaResponse toResponse(Reserva reserva) {
        return toResponse(reserva, List.of());
    }

    public static ReservaResponse toResponse(Reserva reserva, List<PendenciaResponse> pendencias) {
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
                        .toList(),
                pendencias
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
