package com.cohub.cohubapi.reserva.controller;

import com.cohub.cohubapi.reserva.dto.DisponibilidadeSalaRequest;
import com.cohub.cohubapi.reserva.dto.DisponibilidadeSalaResponse;
import com.cohub.cohubapi.reserva.dto.ConfirmarReservaRequest;
import com.cohub.cohubapi.reserva.dto.ReservaResponse;
import com.cohub.cohubapi.reserva.service.ReservaConsultaService;
import com.cohub.cohubapi.reserva.service.ReservaConfirmacaoService;
import com.cohub.cohubapi.reserva.service.ReservaDisponibilidadeService;
import com.cohub.cohubapi.reserva.service.ReservaCancelamentoService;
import com.cohub.cohubapi.security.AuthenticatedUser;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/reservas")
public class ReservaController {

    private final ReservaDisponibilidadeService reservaDisponibilidadeService;
    private final ReservaConfirmacaoService reservaConfirmacaoService;
    private final ReservaConsultaService reservaConsultaService;
    private final ReservaCancelamentoService reservaCancelamentoService;

    public ReservaController(
            ReservaDisponibilidadeService reservaDisponibilidadeService,
            ReservaConfirmacaoService reservaConfirmacaoService,
            ReservaConsultaService reservaConsultaService,
            ReservaCancelamentoService reservaCancelamentoService
    ) {
        this.reservaDisponibilidadeService = reservaDisponibilidadeService;
        this.reservaConfirmacaoService = reservaConfirmacaoService;
        this.reservaConsultaService = reservaConsultaService;
        this.reservaCancelamentoService = reservaCancelamentoService;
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

    @GetMapping("/minhas")
    public ResponseEntity<List<ReservaResponse>> minhasReservas(
            @AuthenticationPrincipal AuthenticatedUser usuario
    ) {
        UUID clienteId = usuario.getId();
        return ResponseEntity.ok(reservaConsultaService.listarPorCliente(clienteId));
    }

    @GetMapping("/prestados")
    public ResponseEntity<List<ReservaResponse>> servicosPrestados(
            @AuthenticationPrincipal AuthenticatedUser usuario
    ) {
        UUID donoId = usuario.getId();
        return ResponseEntity.ok(reservaConsultaService.listarPorDono(donoId));
    }

    @PutMapping("/{id}/cancelar")
    public ResponseEntity<Void> cancelarReserva(
            @PathVariable UUID id,
            @AuthenticationPrincipal AuthenticatedUser usuario
    ) {
        reservaCancelamentoService.cancelar(id, usuario.getId());
        return ResponseEntity.noContent().build();
    }
}
