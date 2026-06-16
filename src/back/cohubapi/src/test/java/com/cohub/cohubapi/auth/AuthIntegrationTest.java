package com.cohub.cohubapi.auth;

import com.cohub.cohubapi.room.repository.SalaRepository;
import com.cohub.cohubapi.reserva.repository.ReservaRepository;
import com.cohub.cohubapi.user.entity.TipoUsuario;
import com.cohub.cohubapi.user.entity.Usuario;
import com.cohub.cohubapi.user.repository.UsuarioRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.json.JsonMapper;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.is;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class AuthIntegrationTest {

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
    void shouldRegisterUserAndPersistPasswordHash() throws Exception {
        String request = """
                {
                  "nome": "Maria Silva",
                  "email": "maria@teste.com",
                  "senha": "Senha@123",
                  "telefone": "31999999999",
                  "tipo": "Cliente",
                  "documento": "12345678901"
                }
                """;

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(request))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.email", is("maria@teste.com")))
                .andExpect(jsonPath("$.tipo", is("Cliente")));

        Usuario usuario = usuarioRepository.findByEmail("maria@teste.com").orElseThrow();
        Assertions.assertNotEquals("Senha@123", usuario.getSenha());
        Assertions.assertTrue(passwordEncoder.matches("Senha@123", usuario.getSenha()));
    }

    @Test
    void shouldLoginAndReturnOwnProfile() throws Exception {
        Usuario usuario = new Usuario();
        usuario.setNome("Joao Silva");
        usuario.setEmail("joao@teste.com");
        usuario.setSenha(passwordEncoder.encode("Senha@123"));
        usuario.setTelefone("31988887777");
        usuario.setTipo(TipoUsuario.DONO);
        usuario.setDocumento("10987654321");
        usuarioRepository.save(usuario);

        String loginRequest = """
                {
                  "email": "joao@teste.com",
                  "senha": "Senha@123"
                }
                """;

        String loginResponse = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginRequest))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").isNotEmpty())
                .andExpect(jsonPath("$.usuario.email", is("joao@teste.com")))
                .andReturn()
                .getResponse()
                .getContentAsString();

        JsonNode jsonNode = objectMapper.readTree(loginResponse);
        String token = jsonNode.get("token").asText();

        mockMvc.perform(get("/api/users/me")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email", is("joao@teste.com")))
                .andExpect(jsonPath("$.tipo", is("Dono")));
    }

    @Test
    void shouldRejectInvalidLogin() throws Exception {
        Usuario usuario = new Usuario();
        usuario.setNome("Joao Silva");
        usuario.setEmail("joao@teste.com");
        usuario.setSenha(passwordEncoder.encode("Senha@123"));
        usuario.setTelefone("31988887777");
        usuario.setTipo(TipoUsuario.DONO);
        usuario.setDocumento("10987654321");
        usuarioRepository.save(usuario);

        String loginRequest = """
                {
                  "email": "joao@teste.com",
                  "senha": "SenhaErrada"
                }
                """;

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginRequest))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.message", is("Email ou senha invalidos.")));
    }

    @Test
    void shouldRejectAccessToProfileWithoutToken() throws Exception {
        mockMvc.perform(get("/api/users/me"))
                .andExpect(status().isUnauthorized());
    }
}
