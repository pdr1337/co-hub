package com.cohub.cohubapi.room;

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
import java.util.UUID;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class RoomIntegrationTest {

    private final JsonMapper objectMapper = new JsonMapper();

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private SalaRepository salaRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @BeforeEach
    void resetData() {
        usuarioRepository.deleteAll();
        salaRepository.deleteAll();
        salaRepository.save(createRoom(
                "11111111-1111-1111-1111-111111111111",
                "Sala 01",
                1,
                "Sala Individual",
                "Av. Afonso Pena, 1000",
                "Centro",
                "Belo Horizonte",
                new BigDecimal("50.00")
        ));
        salaRepository.save(createRoom(
                "22222222-2222-2222-2222-222222222222",
                "Sala 02",
                4,
                "Sala Compartilhada",
                "Av. Afonso Pena, 3000",
                "Centro",
                "Belo Horizonte",
                new BigDecimal("100.00")
        ));
        salaRepository.save(createRoom(
                "33333333-3333-3333-3333-333333333333",
                "Sala 03",
                10,
                "Sala de Reuniao",
                "Rua da Bahia, 500",
                "Lourdes",
                "Belo Horizonte",
                new BigDecimal("300.00")
        ));
    }

    @Test
    void shouldListSeededRooms() throws Exception {
        Usuario usuario = saveUser("cliente@teste.com", TipoUsuario.CLIENTE, "12345678901");
        String token = loginAndGetToken(usuario.getEmail(), "Senha@123");

        mockMvc.perform(get("/api/rooms")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(3)));
    }

    @Test
    void shouldDeleteRoomWhenAuthenticatedUserIsOwner() throws Exception {
        Usuario usuario = saveUser("dono@teste.com", TipoUsuario.DONO, "12345678901");
        String token = loginAndGetToken(usuario.getEmail(), "Senha@123");

        mockMvc.perform(delete("/api/rooms/11111111-1111-1111-1111-111111111111")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message", is("Sala excluida com sucesso.")));
    }

    @Test
    void shouldRejectDeleteRoomWhenAuthenticatedUserIsNotOwner() throws Exception {
        Usuario usuario = saveUser("cliente@teste.com", TipoUsuario.CLIENTE, "12345678901");
        String token = loginAndGetToken(usuario.getEmail(), "Senha@123");

        mockMvc.perform(delete("/api/rooms/22222222-2222-2222-2222-222222222222")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.message", is("Apenas donos podem excluir salas.")));
    }

    @Test
    void shouldReturnNotFoundWhenDeletingUnknownRoom() throws Exception {
        Usuario usuario = saveUser("dono@teste.com", TipoUsuario.DONO, "12345678901");
        String token = loginAndGetToken(usuario.getEmail(), "Senha@123");

        mockMvc.perform(delete("/api/rooms/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message", is("Sala nao encontrada.")));
    }

    private Usuario saveUser(String email, TipoUsuario tipo, String documento) {
        Usuario usuario = new Usuario();
        usuario.setNome("Usuario Teste");
        usuario.setEmail(email);
        usuario.setSenha(passwordEncoder.encode("Senha@123"));
        usuario.setTelefone("31988887777");
        usuario.setTipo(tipo);
        usuario.setDocumento(documento);
        return usuarioRepository.save(usuario);
    }

    private Sala createRoom(
            String id,
            String nome,
            Integer capacidade,
            String tipo,
            String rua,
            String bairro,
            String cidade,
            BigDecimal valorHora
    ) {
        Sala sala = new Sala();
        sala.setId(UUID.fromString(id));
        sala.setNome(nome);
        sala.setCapacidade(capacidade);
        sala.setTipo(tipo);
        sala.setRua(rua);
        sala.setBairro(bairro);
        sala.setCidade(cidade);
        sala.setValorHora(valorHora);
        return sala;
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
