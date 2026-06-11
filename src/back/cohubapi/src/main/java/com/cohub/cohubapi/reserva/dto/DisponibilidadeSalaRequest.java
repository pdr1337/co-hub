package com.cohub.cohubapi.reserva.dto;

import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;
import java.util.UUID;

public record DisponibilidadeSalaRequest(
        @NotNull(message = "Sala e obrigatoria.")
        UUID salaId,

        @NotNull(message = "Inicio da consulta e obrigatorio.")
        LocalDateTime inicioAt,

        @NotNull(message = "Fim da consulta e obrigatorio.")
        LocalDateTime fimAt
) {
}

