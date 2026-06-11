package com.cohub.cohubapi.reserva.controller;

import com.cohub.cohubapi.reserva.dto.DisponibilidadeSalaRequest;
import com.cohub.cohubapi.reserva.dto.DisponibilidadeSalaResponse;
import com.cohub.cohubapi.reserva.dto.ConfirmarReservaRequest;
import com.cohub.cohubapi.reserva.dto.ReservaResponse;
import com.cohub.cohubapi.reserva.service.ReservaConfirmacaoService;
import com.cohub.cohubapi.reserva.service.ReservaDisponibilidadeService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/reservas")
public class ReservaController {

    private final ReservaDisponibilidadeService reservaDisponibilidadeService;
    private final ReservaConfirmacaoService reservaConfirmacaoService;

    public ReservaController(
            ReservaDisponibilidadeService reservaDisponibilidadeService,
            ReservaConfirmacaoService reservaConfirmacaoService
    ) {
        this.reservaDisponibilidadeService = reservaDisponibilidadeService;
        this.reservaConfirmacaoService = reservaConfirmacaoService;
    }

    @PostMapping("/disponibilidade")
    public ResponseEntity<DisponibilidadeSalaResponse> consultarDisponibilidade(
            @Valid @RequestBody DisponibilidadeSalaRequest request
    ) {
        return ResponseEntity.ok(reservaDisponibilidadeService.consultar(request));
    }

    @PostMapping
    public ResponseEntity<ReservaResponse> confirmarReserva(@Valid @RequestBody ConfirmarReservaRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(reservaConfirmacaoService.confirmar(request));
    }
}
