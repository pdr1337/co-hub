package com.cohub.cohubapi.pendencia.mapper;

import com.cohub.cohubapi.pendencia.dto.PendenciaResponse;
import com.cohub.cohubapi.pendencia.entity.Pendencia;

public final class PendenciaMapper {

    private PendenciaMapper() {
    }

    public static PendenciaResponse toResponse(Pendencia pendencia) {
        return new PendenciaResponse(
                pendencia.getId(),
                pendencia.getReservaId(),
                pendencia.getCliente(),
                pendencia.getDescricao(),
                pendencia.getServicosContratados(),
                pendencia.getValorAdicional()
        );
    }
}
