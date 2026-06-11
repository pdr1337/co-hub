package com.cohub.cohubapi.reserva.service;

import com.cohub.cohubapi.common.exception.BadRequestException;

import java.time.LocalDateTime;

final class ReservaPeriodoValidator {

    private ReservaPeriodoValidator() {
    }

    static void validar(LocalDateTime inicioAt, LocalDateTime fimAt) {
        if (!inicioAt.isBefore(fimAt)) {
            throw new BadRequestException("Inicio da reserva deve ser anterior ao fim da reserva.");
        }
    }
}

