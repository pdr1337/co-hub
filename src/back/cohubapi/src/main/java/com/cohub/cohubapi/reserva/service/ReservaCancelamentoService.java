package com.cohub.cohubapi.reserva.service;

import com.cohub.cohubapi.common.exception.BadRequestException;
import com.cohub.cohubapi.common.exception.ResourceNotFoundException;
import com.cohub.cohubapi.reserva.entity.Reserva;
import com.cohub.cohubapi.reserva.entity.ReservaStatus;
import com.cohub.cohubapi.reserva.repository.ReservaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
public class ReservaCancelamentoService {

    private final ReservaRepository reservaRepository;

    public ReservaCancelamentoService(ReservaRepository reservaRepository) {
        this.reservaRepository = reservaRepository;
    }

    @Transactional
    public void cancelar(UUID reservaId, UUID clienteId) {
        Reserva reserva = reservaRepository.findById(reservaId)
                .orElseThrow(() -> new ResourceNotFoundException("Reserva não encontrada."));

        if (!reserva.getCliente().getId().equals(clienteId)) {
            throw new ResourceNotFoundException("Reserva não encontrada."); // Do not leak existence
        }

        if (reserva.getStatus() == ReservaStatus.CANCELADA) {
            throw new BadRequestException("A reserva já está cancelada.");
        }

        reserva.setStatus(ReservaStatus.CANCELADA);
        reservaRepository.save(reserva);
    }
}
