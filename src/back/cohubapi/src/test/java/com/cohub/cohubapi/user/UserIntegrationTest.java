package com.cohub.cohubapi.user;

import com.cohub.cohubapi.room.repository.SalaRepository;
import com.cohub.cohubapi.reserva.repository.ReservaRepository;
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

import static org.hamcrest.Matchers.is;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class UserIntegrationTest {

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
    void shouldDeleteUserThroughUserController() throws Exception {
        Usuario usuario = new Usuario();
        usuario.setNome("Carlos Souza");
        usuario.setEmail("carlos@teste.com");
        usuario.setSenha(passwordEncoder.encode("Senha@123"));
        usuario.setTelefone("31988887777");
        usuario.setTipo(TipoUsuario.DONO);
        usuario.setDocumento("10987654321");
        usuarioRepository.save(usuario);

        String token = loginAndGetToken("carlos@teste.com", "Senha@123");

        mockMvc.perform(delete("/api/users/" + usuario.getId())
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message", is("Usuario deletado com sucesso.")));
    }

    @Test
    void shouldReturnNotFoundWhenDeletingUnknownUser() throws Exception {
        Usuario usuario = new Usuario();
        usuario.setNome("Carlos Souza");
        usuario.setEmail("carlos@teste.com");
        usuario.setSenha(passwordEncoder.encode("Senha@123"));
        usuario.setTelefone("31988887777");
        usuario.setTipo(TipoUsuario.DONO);
        usuario.setDocumento("10987654321");
        usuarioRepository.save(usuario);

        String token = loginAndGetToken("carlos@teste.com", "Senha@123");

        mockMvc.perform(delete("/api/users/11111111-1111-1111-1111-111111111111")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message", is("Usuario nao encontrado.")));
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
