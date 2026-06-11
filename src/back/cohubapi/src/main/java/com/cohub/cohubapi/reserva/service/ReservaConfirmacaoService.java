package com.cohub.cohubapi.reserva.service;

import com.cohub.cohubapi.common.exception.BadRequestException;
import com.cohub.cohubapi.common.exception.ConflictException;
import com.cohub.cohubapi.common.exception.ResourceNotFoundException;
import com.cohub.cohubapi.reserva.dto.ConfirmarReservaRequest;
import com.cohub.cohubapi.reserva.dto.ReservaResponse;
import com.cohub.cohubapi.reserva.entity.ReservaRecurso;
import com.cohub.cohubapi.reserva.entity.Reserva;
import com.cohub.cohubapi.reserva.entity.ReservaStatus;
import com.cohub.cohubapi.reserva.mapper.ReservaMapper;
import com.cohub.cohubapi.reserva.repository.ReservaRepository;
import com.cohub.cohubapi.room.entity.Recurso;
import com.cohub.cohubapi.room.entity.Sala;
import com.cohub.cohubapi.room.repository.SalaRepository;
import com.cohub.cohubapi.user.entity.Usuario;
import com.cohub.cohubapi.user.repository.UsuarioRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;

@Service
public class ReservaConfirmacaoService {

    private final UsuarioRepository usuarioRepository;
    private final SalaRepository salaRepository;
    private final ReservaRepository reservaRepository;

    public ReservaConfirmacaoService(
            UsuarioRepository usuarioRepository,
            SalaRepository salaRepository,
            ReservaRepository reservaRepository
    ) {
        this.usuarioRepository = usuarioRepository;
        this.salaRepository = salaRepository;
        this.reservaRepository = reservaRepository;
    }

    @Transactional
    public ReservaResponse confirmar(ConfirmarReservaRequest request) {
        ReservaPeriodoValidator.validar(request.inicioAt(), request.fimAt());

        Usuario cliente = usuarioRepository.findById(request.clienteId())
                .orElseThrow(() -> new ResourceNotFoundException("Cliente nao encontrado."));

        Sala sala = salaRepository.findByIdAndAtivoTrueForUpdate(request.salaId())
                .orElseThrow(() -> new ResourceNotFoundException("Sala nao encontrada ou inativa."));

        boolean ocupada = reservaRepository.existsOverlappingReservation(
                sala.getId(),
                ReservaStatus.CONFIRMADA,
                request.inicioAt(),
                request.fimAt()
        );

        if (ocupada) {
            throw new ConflictException("Sala indisponivel para o periodo solicitado.");
        }

        Reserva reserva = new Reserva();
        reserva.setCliente(cliente);
        reserva.setSala(sala);
        reserva.setInicioAt(request.inicioAt());
        reserva.setFimAt(request.fimAt());
        reserva.setStatus(ReservaStatus.CONFIRMADA);
        reserva.setRecursosSelecionados(buildReservaRecursos(sala, request.recursoIds()));

        Reserva saved = reservaRepository.save(reserva);
        return ReservaMapper.toResponse(saved);
    }

    private List<ReservaRecurso> buildReservaRecursos(Sala sala, List<java.util.UUID> recursoIds) {
        if (recursoIds == null || recursoIds.isEmpty()) {
            return List.of();
        }

        LinkedHashSet<java.util.UUID> idsUnicos = new LinkedHashSet<>(recursoIds);
        List<ReservaRecurso> reservaRecursos = new ArrayList<>();

        for (java.util.UUID recursoId : idsUnicos) {
            Recurso recurso = sala.getRecursos()
                    .stream()
                    .filter(item -> item.getId().equals(recursoId))
                    .findFirst()
                    .orElseThrow(() -> new ConflictException("Recurso selecionado nao pertence a sala informada."));

            ReservaRecurso reservaRecurso = new ReservaRecurso();
            reservaRecurso.setRecurso(recurso);
            reservaRecurso.setNome(recurso.getNome());
            reservaRecurso.setQuantidade(recurso.getQuantidade());
            reservaRecurso.setValor(recurso.getValor());
            reservaRecursos.add(reservaRecurso);
        }

        return reservaRecursos;
    }
}
