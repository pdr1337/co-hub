package com.cohub.cohubapi.pendencia.service;

import com.cohub.cohubapi.pendencia.dto.PendenciaCreateRequest;
import com.cohub.cohubapi.pendencia.dto.PendenciaResponse;
import com.cohub.cohubapi.pendencia.entity.Pendencia;
import com.cohub.cohubapi.pendencia.mapper.PendenciaMapper;
import com.cohub.cohubapi.pendencia.repository.PendenciaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PendenciaService {

    private final PendenciaRepository pendenciaRepository;

    public PendenciaService(PendenciaRepository pendenciaRepository) {
        this.pendenciaRepository = pendenciaRepository;
    }

    @Transactional
    public PendenciaResponse registrar(PendenciaCreateRequest request) {
        Pendencia pendencia = new Pendencia();
        pendencia.setCliente(request.cliente());
        pendencia.setDescricao(request.descricao());
        pendencia.setServicosContratados(request.servicosContratados());
        pendencia.setValorAdicional(request.valorAdicional());
        pendencia.setReservaId(request.reservaId());

        Pendencia saved = pendenciaRepository.save(pendencia);
        return PendenciaMapper.toResponse(saved);
    }
}
