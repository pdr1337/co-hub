package com.cohub.cohubapi.pagamento.mapper;

import com.cohub.cohubapi.pagamento.dto.PagamentoResponse;
import com.cohub.cohubapi.pagamento.entity.Pagamento;

public final class PagamentoMapper {

    private PagamentoMapper() {
    }

    public static PagamentoResponse toResponse(Pagamento pagamento) {
        return new PagamentoResponse(
                pagamento.getId(),
                pagamento.getReservaId(),
                pagamento.getMetodo().name(),
                pagamento.getValor(),
                pagamento.getStatus()
        );
    }
}
