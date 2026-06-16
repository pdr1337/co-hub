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
import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.notNullValue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ReservaConfirmacaoIntegrationTest {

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
    void shouldConfirmReservationWhenRoomIsFree() throws Exception {
        Usuario cliente = saveClient();
        Sala sala = saveRoom();
        String token = loginAndGetToken(cliente.getEmail(), "Senha@123");

        String request = """
                {
                  "clienteId": "%s",
                  "salaId": "%s",
                  "inicioAt": "2026-06-01T10:00:00",
                  "fimAt": "2026-06-01T12:00:00"
                }
                """.formatted(cliente.getId(), sala.getId());

        mockMvc.perform(post("/api/reservas")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(request))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id", notNullValue()))
                .andExpect(jsonPath("$.clienteId", is(cliente.getId().toString())))
                .andExpect(jsonPath("$.salaId", is(sala.getId().toString())))
                .andExpect(jsonPath("$.status", is("CONFIRMADA")));
    }

    @Test
    void shouldRejectReservationWhenRoomIsBusy() throws Exception {
        Usuario cliente = saveClient();
        Sala sala = saveRoom();
        saveReservation(cliente, sala, LocalDateTime.of(2026, 6, 1, 10, 0), LocalDateTime.of(2026, 6, 1, 12, 0));
        String token = loginAndGetToken(cliente.getEmail(), "Senha@123");

        String request = """
                {
                  "clienteId": "%s",
                  "salaId": "%s",
                  "inicioAt": "2026-06-01T11:00:00",
                  "fimAt": "2026-06-01T13:00:00"
                }
                """.formatted(cliente.getId(), sala.getId());

        mockMvc.perform(post("/api/reservas")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(request))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.message", is("Sala indisponivel para o periodo solicitado.")));
    }

    @Test
    void shouldRejectAdjacentReservationWithInvalidPeriodOnlyWhenEqualBounds() throws Exception {
        Usuario cliente = saveClient();
        Sala sala = saveRoom();
        String token = loginAndGetToken(cliente.getEmail(), "Senha@123");

        String request = """
                {
                  "clienteId": "%s",
                  "salaId": "%s",
                  "inicioAt": "2026-06-01T12:00:00",
                  "fimAt": "2026-06-01T12:00:00"
                }
                """.formatted(cliente.getId(), sala.getId());

        mockMvc.perform(post("/api/reservas")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(request))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message", is("Inicio da reserva deve ser anterior ao fim da reserva.")));
    }

    @Test
    void shouldListReservationsForLoggedClient() throws Exception {
        Usuario cliente = saveClient();
        Sala sala = saveRoom();
        saveReservation(cliente, sala, LocalDateTime.of(2026, 6, 1, 10, 0), LocalDateTime.of(2026, 6, 1, 12, 0));
        String token = loginAndGetToken(cliente.getEmail(), "Senha@123");

        mockMvc.perform(get("/api/reservas/minhas")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].clienteId", is(cliente.getId().toString())))
                .andExpect(jsonPath("$[0].salaNome", is("Sala Teste")))
                .andExpect(jsonPath("$[0].status", is("CONFIRMADA")));
    }

    private Usuario saveClient() {
        Usuario usuario = new Usuario();
        usuario.setNome("Cliente Teste");
        usuario.setEmail("cliente@teste.com");
        usuario.setSenha(passwordEncoder.encode("Senha@123"));
        usuario.setTelefone("31999999999");
        usuario.setTipo(TipoUsuario.CLIENTE);
        usuario.setDocumento("90000000002");
        return usuarioRepository.save(usuario);
    }

    private Sala saveRoom() {
        Usuario owner = new Usuario();
        owner.setNome("Dono Teste");
        owner.setEmail("dono@teste.com");
        owner.setSenha(passwordEncoder.encode("Senha@123"));
        owner.setTelefone("31999999998");
        owner.setTipo(TipoUsuario.DONO);
        owner.setDocumento("90000000001");
        owner = usuarioRepository.save(owner);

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

    private void saveReservation(Usuario cliente, Sala sala, LocalDateTime inicioAt, LocalDateTime fimAt) {
        Reserva reserva = new Reserva();
        reserva.setCliente(cliente);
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
