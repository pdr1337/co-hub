package com.cohub.cohubapi.reserva.service;

import com.cohub.cohubapi.common.exception.ConflictException;
import com.cohub.cohubapi.common.exception.ResourceNotFoundException;
import com.cohub.cohubapi.reserva.dto.ConfirmarReservaRequest;
import com.cohub.cohubapi.reserva.entity.Reserva;
import com.cohub.cohubapi.reserva.entity.ReservaStatus;
import com.cohub.cohubapi.reserva.repository.ReservaRepository;
import com.cohub.cohubapi.room.entity.Sala;
import com.cohub.cohubapi.room.repository.SalaRepository;
import com.cohub.cohubapi.user.entity.TipoUsuario;
import com.cohub.cohubapi.user.entity.Usuario;
import com.cohub.cohubapi.user.repository.UsuarioRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ReservaConfirmacaoServiceTest {

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private SalaRepository salaRepository;

    @Mock
    private ReservaRepository reservaRepository;

    @InjectMocks
    private ReservaConfirmacaoService service;

    @Test
    void shouldConfirmReservationWhenRoomIsFree() {
        UUID clienteId = UUID.randomUUID();
        UUID salaId = UUID.randomUUID();

        Usuario cliente = new Usuario();
        cliente.setId(clienteId);
        cliente.setNome("Cliente Teste");
        cliente.setTipo(TipoUsuario.CLIENTE);

        Sala sala = new Sala();
        sala.setId(salaId);
        sala.setNome("Sala 01");
        sala.setAtivo(true);
        sala.setValorHora(new BigDecimal("120.00"));

        when(usuarioRepository.findById(clienteId)).thenReturn(Optional.of(cliente));
        when(salaRepository.findByIdAndAtivoTrueForUpdate(salaId)).thenReturn(Optional.of(sala));
        when(reservaRepository.existsOverlappingReservation(
                salaId,
                ReservaStatus.CONFIRMADA,
                LocalDateTime.of(2026, 6, 1, 10, 0),
                LocalDateTime.of(2026, 6, 1, 12, 0)
        )).thenReturn(false);
        when(reservaRepository.save(any(Reserva.class))).thenAnswer(invocation -> invocation.getArgument(0));

        var response = service.confirmar(new ConfirmarReservaRequest(
                clienteId,
                salaId,
                LocalDateTime.of(2026, 6, 1, 10, 0),
                LocalDateTime.of(2026, 6, 1, 12, 0),
                List.of()
        ));

        ArgumentCaptor<Reserva> captor = ArgumentCaptor.forClass(Reserva.class);
        verify(reservaRepository).save(captor.capture());
        Reserva saved = captor.getValue();

        assertEquals(clienteId, response.clienteId());
        assertEquals(salaId, response.salaId());
        assertEquals(ReservaStatus.CONFIRMADA, response.status());
        assertEquals(ReservaStatus.CONFIRMADA, saved.getStatus());
    }

    @Test
    void shouldRejectWhenRoomIsBusy() {
        UUID clienteId = UUID.randomUUID();
        UUID salaId = UUID.randomUUID();

        Usuario cliente = new Usuario();
        cliente.setId(clienteId);
        Sala sala = new Sala();
        sala.setId(salaId);
        sala.setAtivo(true);

        when(usuarioRepository.findById(clienteId)).thenReturn(Optional.of(cliente));
        when(salaRepository.findByIdAndAtivoTrueForUpdate(salaId)).thenReturn(Optional.of(sala));
        when(reservaRepository.existsOverlappingReservation(
                salaId,
                ReservaStatus.CONFIRMADA,
                LocalDateTime.of(2026, 6, 1, 10, 0),
                LocalDateTime.of(2026, 6, 1, 12, 0)
        )).thenReturn(true);

        assertThrows(ConflictException.class, () -> service.confirmar(new ConfirmarReservaRequest(
                clienteId,
                salaId,
                LocalDateTime.of(2026, 6, 1, 10, 0),
                LocalDateTime.of(2026, 6, 1, 12, 0),
                List.of()
        )));
    }

    @Test
    void shouldRejectUnknownClient() {
        UUID clienteId = UUID.randomUUID();
        UUID salaId = UUID.randomUUID();

        when(usuarioRepository.findById(clienteId)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> service.confirmar(new ConfirmarReservaRequest(
                clienteId,
                salaId,
                LocalDateTime.of(2026, 6, 1, 10, 0),
                LocalDateTime.of(2026, 6, 1, 12, 0),
                List.of()
        )));
    }
}
