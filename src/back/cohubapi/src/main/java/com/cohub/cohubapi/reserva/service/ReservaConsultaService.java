package com.cohub.cohubapi.reserva.service;

import com.cohub.cohubapi.reserva.dto.ReservaResponse;
import com.cohub.cohubapi.reserva.entity.Reserva;
import com.cohub.cohubapi.reserva.mapper.ReservaMapper;
import com.cohub.cohubapi.reserva.repository.ReservaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class ReservaConsultaService {

    private final ReservaRepository reservaRepository;

    public ReservaConsultaService(ReservaRepository reservaRepository) {
        this.reservaRepository = reservaRepository;
    }

    @Transactional(readOnly = true)
    public List<ReservaResponse> listarPorCliente(UUID clienteId) {
        List<Reserva> reservas = reservaRepository.findByClienteIdOrderByInicioAtDesc(clienteId);
        return reservas.stream().map(ReservaMapper::toResponse).toList();
    }
}
