package com.cohub.cohubapi.reserva;

import com.cohub.cohubapi.reserva.entity.Reserva;
import com.cohub.cohubapi.reserva.entity.ReservaStatus;
import com.cohub.cohubapi.reserva.repository.ReservaRepository;
import com.cohub.cohubapi.room.entity.Sala;
import com.cohub.cohubapi.room.repository.SalaRepository;
import com.cohub.cohubapi.user.entity.TipoUsuario;
import com.cohub.cohubapi.user.entity.Usuario;
import com.cohub.cohubapi.user.repository.UsuarioRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest
@ActiveProfiles("test")
class ReservaRepositoryTest {

    @Autowired
    private ReservaRepository reservaRepository;

    @Autowired
    private SalaRepository salaRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @BeforeEach
    void resetData() {
        reservaRepository.deleteAll();
        salaRepository.deleteAll();
        usuarioRepository.deleteAll();
    }

    @Test
    void shouldKeepRoomActiveByDefaultAndFindItOnlyWhenActive() {
        Usuario dono = saveOwner();
        Sala sala = new Sala();
        sala.setDono(dono);
        sala.setNome("Sala Teste");
        sala.setCapacidade(4);
        sala.setTipo("Sala de Reuniao");
        sala.setRua("Rua A, 123");
        sala.setBairro("Centro");
        sala.setCidade("Belo Horizonte");
        sala.setValorHora(new BigDecimal("120.00"));
        sala.setImagemSalaUrl("/uploads/rooms/teste.png");

        Sala saved = salaRepository.save(sala);

        assertTrue(saved.isAtivo());
        assertTrue(salaRepository.findByIdAndAtivoTrue(saved.getId()).isPresent());

        saved.setAtivo(false);
        salaRepository.save(saved);

        assertFalse(salaRepository.findByIdAndAtivoTrue(saved.getId()).isPresent());
    }

    @Test
    void shouldDetectOverlappingConfirmedReservationsAndIgnoreAdjacency() {
        Usuario cliente = saveClient();
        Sala sala = saveRoom();

        Reserva reserva = new Reserva();
        reserva.setCliente(cliente);
        reserva.setSala(sala);
        reserva.setInicioAt(LocalDateTime.of(2026, 6, 1, 10, 0));
        reserva.setFimAt(LocalDateTime.of(2026, 6, 1, 12, 0));
        reserva.setStatus(ReservaStatus.CONFIRMADA);
        Reserva saved = reservaRepository.save(reserva);

        assertNotNull(saved.getId());

        boolean overlapsMidWindow = reservaRepository.existsOverlappingReservation(
                sala.getId(),
                ReservaStatus.CONFIRMADA,
                LocalDateTime.of(2026, 6, 1, 11, 0),
                LocalDateTime.of(2026, 6, 1, 13, 0)
        );
        boolean overlapsAdjacentWindow = reservaRepository.existsOverlappingReservation(
                sala.getId(),
                ReservaStatus.CONFIRMADA,
                LocalDateTime.of(2026, 6, 1, 12, 0),
                LocalDateTime.of(2026, 6, 1, 14, 0)
        );

        assertTrue(overlapsMidWindow);
        assertFalse(overlapsAdjacentWindow);
    }

    @Test
    void shouldIgnoreCancelledReservationsInConflictCheck() {
        Usuario cliente = saveClient();
        Sala sala = saveRoom();

        Reserva reserva = new Reserva();
        reserva.setCliente(cliente);
        reserva.setSala(sala);
        reserva.setInicioAt(LocalDateTime.of(2026, 6, 1, 10, 0));
        reserva.setFimAt(LocalDateTime.of(2026, 6, 1, 12, 0));
        reserva.setStatus(ReservaStatus.CANCELADA);
        reservaRepository.save(reserva);

        boolean overlaps = reservaRepository.existsOverlappingReservation(
                sala.getId(),
                ReservaStatus.CONFIRMADA,
                LocalDateTime.of(2026, 6, 1, 11, 0),
                LocalDateTime.of(2026, 6, 1, 13, 0)
        );

        assertFalse(overlaps);
    }

    private Usuario saveOwner() {
        Usuario usuario = new Usuario();
        usuario.setNome("Dono Teste");
        usuario.setEmail("dono@teste.com");
        usuario.setSenha("hash");
        usuario.setTelefone("31999999999");
        usuario.setTipo(TipoUsuario.DONO);
        usuario.setDocumento("90000000001");
        return usuarioRepository.save(usuario);
    }

    private Usuario saveClient() {
        Usuario usuario = new Usuario();
        usuario.setNome("Cliente Teste");
        usuario.setEmail("cliente@teste.com");
        usuario.setSenha("hash");
        usuario.setTelefone("31999999998");
        usuario.setTipo(TipoUsuario.CLIENTE);
        usuario.setDocumento("90000000002");
        return usuarioRepository.save(usuario);
    }

    private Sala saveRoom() {
        Sala sala = new Sala();
        sala.setDono(saveOwner());
        sala.setNome("Sala Teste");
        sala.setCapacidade(4);
        sala.setTipo("Sala de Reuniao");
        sala.setRua("Rua A, 123");
        sala.setBairro("Centro");
        sala.setCidade("Belo Horizonte");
        sala.setValorHora(new BigDecimal("120.00"));
        sala.setImagemSalaUrl("/uploads/rooms/teste.png");
        return salaRepository.save(sala);
    }
}
