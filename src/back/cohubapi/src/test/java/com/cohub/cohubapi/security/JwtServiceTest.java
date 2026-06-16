package com.cohub.cohubapi.security;

import com.cohub.cohubapi.config.JwtProperties;
import com.cohub.cohubapi.user.entity.TipoUsuario;
import com.cohub.cohubapi.user.entity.Usuario;
import org.junit.jupiter.api.Test;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class JwtServiceTest {

    private final JwtService jwtService = new JwtService(new JwtProperties(
            "01234567890123456789012345678901",
            3_600_000
    ));
    private final JwtService shortSecretJwtService = new JwtService(new JwtProperties(
            "short-secret",
            3_600_000
    ));

    @Test
    void shouldGenerateAndValidateToken() {
        Usuario usuario = new Usuario();
        usuario.setId(UUID.randomUUID());
        usuario.setNome("Maria");
        usuario.setEmail("maria@teste.com");
        usuario.setSenha("hash");
        usuario.setTelefone("31999999999");
        usuario.setTipo(TipoUsuario.CLIENTE);
        usuario.setDocumento("12345678901");

        String token = jwtService.generateToken(usuario);
        AuthenticatedUser principal = new AuthenticatedUser(usuario);

        assertEquals("maria@teste.com", jwtService.extractUsername(token));
        assertEquals(usuario.getId(), jwtService.extractUserId(token));
        assertTrue(jwtService.isTokenValid(token, principal));
    }

    @Test
    void shouldWorkWithShortSecretByDerivingSecureKey() {
        Usuario usuario = new Usuario();
        usuario.setId(UUID.randomUUID());
        usuario.setNome("Joao");
        usuario.setEmail("joao@teste.com");
        usuario.setSenha("hash");
        usuario.setTelefone("31988888888");
        usuario.setTipo(TipoUsuario.CLIENTE);
        usuario.setDocumento("12345678901");

        String token = shortSecretJwtService.generateToken(usuario);
        AuthenticatedUser principal = new AuthenticatedUser(usuario);

        assertEquals("joao@teste.com", shortSecretJwtService.extractUsername(token));
        assertEquals(usuario.getId(), shortSecretJwtService.extractUserId(token));
        assertTrue(shortSecretJwtService.isTokenValid(token, principal));
    }
}
