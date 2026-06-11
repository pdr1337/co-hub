package com.cohub.cohubapi.room;

import com.cohub.cohubapi.room.entity.Sala;
import com.cohub.cohubapi.room.entity.Recurso;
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
import org.springframework.mock.web.MockMultipartFile;

import java.math.BigDecimal;
import java.util.UUID;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.hamcrest.Matchers.notNullValue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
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
    private ReservaRepository reservaRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @BeforeEach
    void resetData() {
        reservaRepository.deleteAll();
        salaRepository.deleteAll();
        usuarioRepository.deleteAll();

        Usuario ownerOne = usuarioRepository.save(createOwner("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa", "dono1@teste.com", "11111111111"));
        Usuario ownerTwo = usuarioRepository.save(createOwner("bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb", "dono2@teste.com", "22222222222"));

        salaRepository.save(createRoom(
                "11111111-1111-1111-1111-111111111111",
                ownerOne,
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
                ownerTwo,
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
                ownerOne,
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
    void shouldReturnRoomDetails() throws Exception {
        Usuario usuario = saveUser("cliente@teste.com", TipoUsuario.CLIENTE, "12345678901");
        String token = loginAndGetToken(usuario.getEmail(), "Senha@123");

        mockMvc.perform(get("/api/rooms/11111111-1111-1111-1111-111111111111")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id", is("11111111-1111-1111-1111-111111111111")))
                .andExpect(jsonPath("$.donoId", is("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa")))
                .andExpect(jsonPath("$.nome", is("Sala 01")))
                .andExpect(jsonPath("$.imagemSalaUrl", is("/uploads/rooms/sala-01.jpg")))
                .andExpect(jsonPath("$.mapaUrl", is("https://maps.google.com/?q=Sala+01")))
                .andExpect(jsonPath("$.recursos", hasSize(2)));
    }

    @Test
    void shouldCreateRoomWhenAuthenticatedUserIsOwner() throws Exception {
        String ownerEmail = "novodono@teste.com";
        saveUser(ownerEmail, TipoUsuario.DONO, "33333333333");
        String token = loginAndGetToken(ownerEmail, "Senha@123");

        String request = """
                {
                  "nome": "Sala Premium",
                  "capacidade": 6,
                  "tipo": "Sala de Reuniao",
                  "ruaComplemento": "Rua Timbiras, 10",
                  "bairro": "Funcionarios",
                  "cidade": "Belo Horizonte",
                  "valorHora": 180.50,
                  "mapaUrl": "https://maps.google.com/?q=Rua+Timbiras,+10",
                  "recursos": [
                    {
                      "nome": "Cafe",
                      "quantidade": 2,
                      "valor": 15.00
                    },
                    {
                      "nome": "Projetor",
                      "quantidade": 1,
                      "valor": 80.00
                    }
                  ]
                }
                """;
        MockMultipartFile payloadPart = new MockMultipartFile(
                "payload",
                "",
                MediaType.APPLICATION_JSON_VALUE,
                request.getBytes()
        );
        MockMultipartFile imagePart = new MockMultipartFile(
                "imagemSala",
                "premium.png",
                MediaType.IMAGE_PNG_VALUE,
                "png-content".getBytes()
        );

        mockMvc.perform(multipart("/api/rooms")
                        .header("Authorization", "Bearer " + token)
                        .file(payloadPart)
                        .file(imagePart))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id", notNullValue()))
                .andExpect(jsonPath("$.nome", is("Sala Premium")))
                .andExpect(jsonPath("$.donoId", notNullValue()))
                .andExpect(jsonPath("$.imagemSalaUrl", notNullValue()))
                .andExpect(jsonPath("$.mapaUrl", is("https://maps.google.com/?q=Rua+Timbiras,+10")))
                .andExpect(jsonPath("$.recursos", hasSize(2)));
    }

    @Test
    void shouldRejectCreateRoomWhenAuthenticatedUserIsNotOwner() throws Exception {
        String clientEmail = "cliente@teste.com";
        saveUser(clientEmail, TipoUsuario.CLIENTE, "12345678901");
        String token = loginAndGetToken(clientEmail, "Senha@123");

        String request = """
                {
                  "nome": "Sala Premium",
                  "capacidade": 6,
                  "tipo": "Sala de Reuniao",
                  "ruaComplemento": "Rua Timbiras, 10",
                  "bairro": "Funcionarios",
                  "cidade": "Belo Horizonte",
                  "valorHora": 180.50,
                  "recursos": []
                }
                """;
        MockMultipartFile payloadPart = new MockMultipartFile(
                "payload",
                "",
                MediaType.APPLICATION_JSON_VALUE,
                request.getBytes()
        );
        MockMultipartFile imagePart = new MockMultipartFile(
                "imagemSala",
                "premium.png",
                MediaType.IMAGE_PNG_VALUE,
                "png-content".getBytes()
        );

        mockMvc.perform(multipart("/api/rooms")
                        .header("Authorization", "Bearer " + token)
                        .file(payloadPart)
                        .file(imagePart))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.message", is("Apenas donos podem cadastrar salas.")));
    }

    @Test
    void shouldRejectCreateRoomWithInvalidResource() throws Exception {
        String ownerEmail = "novodono@teste.com";
        saveUser(ownerEmail, TipoUsuario.DONO, "33333333333");
        String token = loginAndGetToken(ownerEmail, "Senha@123");

        String request = """
                {
                  "nome": "Sala Premium",
                  "capacidade": 6,
                  "tipo": "Sala de Reuniao",
                  "ruaComplemento": "Rua Timbiras, 10",
                  "bairro": "Funcionarios",
                  "cidade": "Belo Horizonte",
                  "valorHora": 180.50,
                  "recursos": [
                    {
                      "nome": "",
                      "quantidade": 0,
                      "valor": -1
                    }
                  ]
                }
                """;
        MockMultipartFile payloadPart = new MockMultipartFile(
                "payload",
                "",
                MediaType.APPLICATION_JSON_VALUE,
                request.getBytes()
        );
        MockMultipartFile imagePart = new MockMultipartFile(
                "imagemSala",
                "premium.png",
                MediaType.IMAGE_PNG_VALUE,
                "png-content".getBytes()
        );

        mockMvc.perform(multipart("/api/rooms")
                        .header("Authorization", "Bearer " + token)
                        .file(payloadPart)
                        .file(imagePart))
                .andExpect(status().isBadRequest());
    }

    @Test
    void shouldRejectCreateRoomWithInvalidImageType() throws Exception {
        String ownerEmail = "novodono@teste.com";
        saveUser(ownerEmail, TipoUsuario.DONO, "33333333333");
        String token = loginAndGetToken(ownerEmail, "Senha@123");

        String request = """
                {
                  "nome": "Sala Premium",
                  "capacidade": 6,
                  "tipo": "Sala de Reuniao",
                  "ruaComplemento": "Rua Timbiras, 10",
                  "bairro": "Funcionarios",
                  "cidade": "Belo Horizonte",
                  "valorHora": 180.50,
                  "recursos": []
                }
                """;
        MockMultipartFile payloadPart = new MockMultipartFile(
                "payload",
                "",
                MediaType.APPLICATION_JSON_VALUE,
                request.getBytes()
        );
        MockMultipartFile imagePart = new MockMultipartFile(
                "imagemSala",
                "premium.txt",
                MediaType.TEXT_PLAIN_VALUE,
                "invalid".getBytes()
        );

        mockMvc.perform(multipart("/api/rooms")
                        .header("Authorization", "Bearer " + token)
                        .file(payloadPart)
                        .file(imagePart))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message", is("Tipo de arquivo da imagem da sala invalido.")));
    }

    @Test
    void shouldDeleteRoomWhenAuthenticatedUserIsOwner() throws Exception {
        Usuario usuario = usuarioRepository.findByEmail("dono1@teste.com").orElseThrow();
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
    void shouldRejectDeleteRoomWhenRoomBelongsToAnotherOwner() throws Exception {
        Usuario usuario = usuarioRepository.findByEmail("dono1@teste.com").orElseThrow();
        String token = loginAndGetToken(usuario.getEmail(), "Senha@123");

        mockMvc.perform(delete("/api/rooms/22222222-2222-2222-2222-222222222222")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.message", is("Voce nao pode excluir uma sala de outro dono.")));
    }

    @Test
    void shouldReturnNotFoundWhenDeletingUnknownRoom() throws Exception {
        Usuario usuario = usuarioRepository.findByEmail("dono1@teste.com").orElseThrow();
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
            Usuario owner,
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
        sala.setDono(owner);
        sala.setImagemSalaUrl("/uploads/rooms/" + nome.toLowerCase().replace(" ", "-") + ".jpg");
        sala.setMapaUrl("https://maps.google.com/?q=" + nome.replace(" ", "+"));
        if ("Sala 01".equals(nome)) {
            sala.setRecursos(java.util.List.of(
                    createResource("44444444-4444-4444-4444-444444444441", "Cafe", 2, "15.00"),
                    createResource("44444444-4444-4444-4444-444444444442", "Projetor", 1, "60.00")
            ));
        }
        return sala;
    }

    private Recurso createResource(String id, String nome, int quantidade, String valor) {
        Recurso recurso = new Recurso();
        recurso.setId(UUID.fromString(id));
        recurso.setNome(nome);
        recurso.setQuantidade(quantidade);
        recurso.setValor(new BigDecimal(valor));
        return recurso;
    }

    private Usuario createOwner(String id, String email, String documento) {
        Usuario usuario = new Usuario();
        usuario.setId(UUID.fromString(id));
        usuario.setNome("Dono Base");
        usuario.setEmail(email);
        usuario.setSenha(passwordEncoder.encode("Senha@123"));
        usuario.setTelefone("31988887777");
        usuario.setTipo(TipoUsuario.DONO);
        usuario.setDocumento(documento);
        return usuario;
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
