package com.cohub.cohubapi.reserva.service;

import com.cohub.cohubapi.common.exception.BadRequestException;
import com.cohub.cohubapi.common.exception.ResourceNotFoundException;
import com.cohub.cohubapi.reserva.dto.DisponibilidadeSalaRequest;
import com.cohub.cohubapi.reserva.entity.ReservaStatus;
import com.cohub.cohubapi.reserva.repository.ReservaRepository;
import com.cohub.cohubapi.room.entity.Sala;
import com.cohub.cohubapi.room.repository.SalaRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ReservaDisponibilidadeServiceTest {

    @Mock
    private SalaRepository salaRepository;

    @Mock
    private ReservaRepository reservaRepository;

    @InjectMocks
    private ReservaDisponibilidadeService service;

    @Test
    void shouldReturnUnavailableWhenConfirmedReservationOverlaps() {
        UUID salaId = UUID.randomUUID();
        Sala sala = new Sala();
        sala.setId(salaId);
        sala.setNome("Sala 01");
        sala.setAtivo(true);

        when(salaRepository.findByIdAndAtivoTrue(salaId)).thenReturn(Optional.of(sala));
        when(reservaRepository.existsOverlappingReservation(
                salaId,
                ReservaStatus.CONFIRMADA,
                LocalDateTime.of(2026, 6, 1, 10, 0),
                LocalDateTime.of(2026, 6, 1, 12, 0)
        )).thenReturn(true);

        var response = service.consultar(new DisponibilidadeSalaRequest(
                salaId,
                LocalDateTime.of(2026, 6, 1, 10, 0),
                LocalDateTime.of(2026, 6, 1, 12, 0)
        ));

        assertFalse(response.disponivel());
        verify(reservaRepository).existsOverlappingReservation(
                salaId,
                ReservaStatus.CONFIRMADA,
                LocalDateTime.of(2026, 6, 1, 10, 0),
                LocalDateTime.of(2026, 6, 1, 12, 0)
        );
    }

    @Test
    void shouldReturnAvailableWhenNoConfirmedReservationOverlaps() {
        UUID salaId = UUID.randomUUID();
        Sala sala = new Sala();
        sala.setId(salaId);
        sala.setNome("Sala 01");
        sala.setAtivo(true);

        when(salaRepository.findByIdAndAtivoTrue(salaId)).thenReturn(Optional.of(sala));
        when(reservaRepository.existsOverlappingReservation(
                salaId,
                ReservaStatus.CONFIRMADA,
                LocalDateTime.of(2026, 6, 1, 12, 0),
                LocalDateTime.of(2026, 6, 1, 14, 0)
        )).thenReturn(false);

        var response = service.consultar(new DisponibilidadeSalaRequest(
                salaId,
                LocalDateTime.of(2026, 6, 1, 12, 0),
                LocalDateTime.of(2026, 6, 1, 14, 0)
        ));

        assertTrue(response.disponivel());
    }

    @Test
    void shouldRejectInvalidPeriod() {
        UUID salaId = UUID.randomUUID();

        assertThrows(BadRequestException.class, () -> service.consultar(new DisponibilidadeSalaRequest(
                salaId,
                LocalDateTime.of(2026, 6, 1, 12, 0),
                LocalDateTime.of(2026, 6, 1, 12, 0)
        )));
    }

    @Test
    void shouldRejectInactiveRoom() {
        UUID salaId = UUID.randomUUID();
        when(salaRepository.findByIdAndAtivoTrue(salaId)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> service.consultar(new DisponibilidadeSalaRequest(
                salaId,
                LocalDateTime.of(2026, 6, 1, 12, 0),
                LocalDateTime.of(2026, 6, 1, 14, 0)
        )));
    }
}
