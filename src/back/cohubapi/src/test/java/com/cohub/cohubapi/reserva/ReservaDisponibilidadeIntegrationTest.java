package com.cohub.cohubapi.reserva;

import com.cohub.cohubapi.reserva.entity.Reserva;
import com.cohub.cohubapi.reserva.entity.ReservaStatus;
import com.cohub.cohubapi.reserva.repository.ReservaRepository;
import com.cohub.cohubapi.room.entity.Sala;
import com.cohub.cohubapi.room.repository.SalaRepository;
import com.cohub.cohubapi.user.entity.TipoUsuario;
import com.cohub.cohubapi.user.entity.Usuario;
import com.cohub.cohubapi.user.repository.UsuarioRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.json.JsonMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import static org.hamcrest.Matchers.is;
import static org.hamcrest.Matchers.notNullValue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ReservaDisponibilidadeIntegrationTest {

    private final JsonMapper objectMapper = new JsonMapper();

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private SalaRepository salaRepository;

    @Autowired
    private ReservaRepository reservaRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @BeforeEach
    void cleanDatabase() {
        reservaRepository.deleteAll();
        salaRepository.deleteAll();
        usuarioRepository.deleteAll();
    }

    @Test
    void shouldReportRoomAsUnavailableWhenConfirmedReservationOverlaps() throws Exception {
        Usuario owner = saveOwner();
        Sala sala = saveRoom(owner);
        saveReservation(owner, sala, LocalDateTime.of(2026, 6, 1, 10, 0), LocalDateTime.of(2026, 6, 1, 12, 0));
        String token = loginAndGetToken(owner.getEmail(), "Senha@123");

        String request = """
                {
                  "salaId": "%s",
                  "inicioAt": "2026-06-01T11:00:00",
                  "fimAt": "2026-06-01T13:00:00"
                }
                """.formatted(sala.getId());

        mockMvc.perform(post("/api/reservas/disponibilidade")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(request))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.salaId", is(sala.getId().toString())))
                .andExpect(jsonPath("$.salaNome", is("Sala Teste")))
                .andExpect(jsonPath("$.disponivel", is(false)));
    }

    @Test
    void shouldReportRoomAsAvailableForAdjacentPeriod() throws Exception {
        Usuario owner = saveOwner();
        Sala sala = saveRoom(owner);
        saveReservation(owner, sala, LocalDateTime.of(2026, 6, 1, 10, 0), LocalDateTime.of(2026, 6, 1, 12, 0));
        String token = loginAndGetToken(owner.getEmail(), "Senha@123");

        String request = """
                {
                  "salaId": "%s",
                  "inicioAt": "2026-06-01T12:00:00",
                  "fimAt": "2026-06-01T14:00:00"
                }
                """.formatted(sala.getId());

        mockMvc.perform(post("/api/reservas/disponibilidade")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(request))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.disponivel", is(true)))
                .andExpect(jsonPath("$.inicioAt", notNullValue()))
                .andExpect(jsonPath("$.fimAt", notNullValue()));
    }

    @Test
    void shouldRejectInvalidPeriod() throws Exception {
        Usuario owner = saveOwner();
        Sala sala = saveRoom(owner);
        String token = loginAndGetToken(owner.getEmail(), "Senha@123");

        String request = """
                {
                  "salaId": "%s",
                  "inicioAt": "2026-06-01T12:00:00",
                  "fimAt": "2026-06-01T12:00:00"
                }
                """.formatted(sala.getId());

        mockMvc.perform(post("/api/reservas/disponibilidade")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(request))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message", is("Inicio da reserva deve ser anterior ao fim da reserva.")));
    }

    private Usuario saveOwner() {
        Usuario usuario = new Usuario();
        usuario.setNome("Dono Teste");
        usuario.setEmail("dono@teste.com");
        usuario.setSenha(passwordEncoder.encode("Senha@123"));
        usuario.setTelefone("31999999999");
        usuario.setTipo(TipoUsuario.DONO);
        usuario.setDocumento("90000000001");
        return usuarioRepository.save(usuario);
    }

    private Sala saveRoom(Usuario owner) {
        Sala sala = new Sala();
        sala.setDono(owner);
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

    private void saveReservation(Usuario owner, Sala sala, LocalDateTime inicioAt, LocalDateTime fimAt) {
        Reserva reserva = new Reserva();
        reserva.setCliente(owner);
        reserva.setSala(sala);
        reserva.setInicioAt(inicioAt);
        reserva.setFimAt(fimAt);
        reserva.setStatus(ReservaStatus.CONFIRMADA);
        reservaRepository.save(reserva);
    }

    private String loginAndGetToken(String email, String senha) throws Exception {
        String loginRequest = """
                {
                  "email": "%s",
                  "senha": "%s"
                }
                """.formatted(email, senha);

        String loginResponse = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginRequest))
                .andExpect(status().isOk())
                .andReturn()
                .getResponse()
                .getContentAsString();

        JsonNode jsonNode = objectMapper.readTree(loginResponse);
        return jsonNode.get("token").asText();
    }
}
