package com.cohub.cohubapi.reserva.service;

import com.cohub.cohubapi.reserva.dto.ReservaResponse;
import com.cohub.cohubapi.reserva.entity.Reserva;
import com.cohub.cohubapi.reserva.mapper.ReservaMapper;
import com.cohub.cohubapi.reserva.repository.ReservaRepository;
import com.cohub.cohubapi.pendencia.repository.PendenciaRepository;
import com.cohub.cohubapi.pendencia.entity.Pendencia;
import com.cohub.cohubapi.pendencia.mapper.PendenciaMapper;
import com.cohub.cohubapi.pendencia.dto.PendenciaResponse;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class ReservaConsultaService {

    private final ReservaRepository reservaRepository;
    private final PendenciaRepository pendenciaRepository;

    public ReservaConsultaService(ReservaRepository reservaRepository, PendenciaRepository pendenciaRepository) {
        this.reservaRepository = reservaRepository;
        this.pendenciaRepository = pendenciaRepository;
    }

    @Transactional(readOnly = true)
    public List<ReservaResponse> listarPorCliente(UUID clienteId) {
        List<Reserva> reservas = reservaRepository.findByClienteIdOrderByInicioAtDesc(clienteId);
        return mapToResponseWithPendencias(reservas);
    }

    @Transactional(readOnly = true)
    public List<ReservaResponse> listarPorDono(UUID donoId) {
        List<Reserva> reservas = reservaRepository.findBySalaDonoIdOrderByInicioAtDesc(donoId);
        return mapToResponseWithPendencias(reservas);
    }

    private List<ReservaResponse> mapToResponseWithPendencias(List<Reserva> reservas) {
        if (reservas.isEmpty()) {
            return List.of();
        }

        List<String> reservaIds = reservas.stream().map(r -> r.getId().toString()).toList();
        List<Pendencia> pendencias = pendenciaRepository.findByReservaIdIn(reservaIds);

        Map<String, List<PendenciaResponse>> pendenciasPorReserva = pendencias.stream()
                .map(PendenciaMapper::toResponse)
                .collect(Collectors.groupingBy(PendenciaResponse::reservaId));

        return reservas.stream().map(reserva -> {
            List<PendenciaResponse> pendenciasDaReserva = pendenciasPorReserva.getOrDefault(reserva.getId().toString(), List.of());
            return ReservaMapper.toResponse(reserva, pendenciasDaReserva);
        }).toList();
    }
}
