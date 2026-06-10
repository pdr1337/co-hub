package com.cohub.cohubapi.pagamento.service;

import com.cohub.cohubapi.common.exception.BadRequestException;
import com.cohub.cohubapi.pagamento.dto.PagamentoCreateRequest;
import com.cohub.cohubapi.pagamento.dto.PagamentoResponse;
import com.cohub.cohubapi.pagamento.entity.MetodoPagamento;
import com.cohub.cohubapi.pagamento.entity.Pagamento;
import com.cohub.cohubapi.pagamento.mapper.PagamentoMapper;
import com.cohub.cohubapi.pagamento.repository.PagamentoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PagamentoService {

    private final PagamentoRepository pagamentoRepository;

    public PagamentoService(PagamentoRepository pagamentoRepository) {
        this.pagamentoRepository = pagamentoRepository;
    }

    @Transactional
    public PagamentoResponse registrar(PagamentoCreateRequest request) {
        Pagamento pagamento = new Pagamento();
        pagamento.setMetodo(parseMetodo(request.metodo()));
        pagamento.setValor(request.valor());
        pagamento.setReservaId(request.reservaId());
        // status permanece "PENDENTE" (valor inicial definido na entidade)

        Pagamento saved = pagamentoRepository.save(pagamento);
        return PagamentoMapper.toResponse(saved);
    }

    private MetodoPagamento parseMetodo(String metodo) {
        try {
            return MetodoPagamento.valueOf(metodo.trim().toUpperCase());
        } catch (IllegalArgumentException exception) {
            throw new BadRequestException("Metodo de pagamento invalido: " + metodo);
        }
    }
}
