package com.cohub.cohubapi.reserva.service;

import com.cohub.cohubapi.common.exception.BadRequestException;
import com.cohub.cohubapi.common.exception.ResourceNotFoundException;
import com.cohub.cohubapi.reserva.dto.DisponibilidadeSalaRequest;
import com.cohub.cohubapi.reserva.dto.DisponibilidadeSalaResponse;
import com.cohub.cohubapi.reserva.entity.ReservaStatus;
import com.cohub.cohubapi.reserva.repository.ReservaRepository;
import com.cohub.cohubapi.room.entity.Sala;
import com.cohub.cohubapi.room.repository.SalaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ReservaDisponibilidadeService {

    private final SalaRepository salaRepository;
    private final ReservaRepository reservaRepository;

    public ReservaDisponibilidadeService(SalaRepository salaRepository, ReservaRepository reservaRepository) {
        this.salaRepository = salaRepository;
        this.reservaRepository = reservaRepository;
    }

    @Transactional(readOnly = true)
    public DisponibilidadeSalaResponse consultar(DisponibilidadeSalaRequest request) {
        ReservaPeriodoValidator.validar(request.inicioAt(), request.fimAt());

        Sala sala = salaRepository.findByIdAndAtivoTrue(request.salaId())
                .orElseThrow(() -> new ResourceNotFoundException("Sala nao encontrada ou inativa."));

        boolean ocupada = reservaRepository.existsOverlappingReservation(
                sala.getId(),
                ReservaStatus.CONFIRMADA,
                request.inicioAt(),
                request.fimAt()
        );

        return new DisponibilidadeSalaResponse(
                sala.getId(),
                sala.getNome(),
                request.inicioAt(),
                request.fimAt(),
                !ocupada
        );
    }
}
