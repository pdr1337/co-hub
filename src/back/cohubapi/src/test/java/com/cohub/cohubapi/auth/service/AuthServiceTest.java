package com.cohub.cohubapi.auth.service;

import com.cohub.cohubapi.auth.dto.AuthResponse;
import com.cohub.cohubapi.auth.dto.LoginRequest;
import com.cohub.cohubapi.auth.dto.RegisterRequest;
import com.cohub.cohubapi.common.exception.ConflictException;
import com.cohub.cohubapi.security.AuthenticatedUser;
import com.cohub.cohubapi.security.JwtService;
import com.cohub.cohubapi.user.entity.TipoUsuario;
import com.cohub.cohubapi.user.entity.Usuario;
import com.cohub.cohubapi.user.repository.UsuarioRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private AuthenticationManager authenticationManager;

    @Mock
    private JwtService jwtService;

    @InjectMocks
    private AuthService authService;

    private RegisterRequest registerRequest;

    @BeforeEach
    void setUp() {
        registerRequest = new RegisterRequest(
                "Maria Silva",
                "maria@teste.com",
                "Senha@123",
                "31999999999",
                TipoUsuario.CLIENTE,
                "12345678901"
        );
    }

    @Test
    void shouldRegisterUserWithHashedPassword() {
        when(usuarioRepository.existsByEmail(registerRequest.email())).thenReturn(false);
        when(usuarioRepository.existsByDocumento(registerRequest.documento())).thenReturn(false);
        when(passwordEncoder.encode(registerRequest.senha())).thenReturn("hashed-password");
        when(usuarioRepository.save(any(Usuario.class))).thenAnswer(invocation -> invocation.getArgument(0));

        var response = authService.register(registerRequest);

        ArgumentCaptor<Usuario> captor = ArgumentCaptor.forClass(Usuario.class);
        verify(usuarioRepository).save(captor.capture());
        Usuario saved = captor.getValue();

        assertEquals("hashed-password", saved.getSenha());
        assertEquals("maria@teste.com", response.email());
        assertEquals(TipoUsuario.CLIENTE, response.tipo());
    }

    @Test
    void shouldRejectDuplicateEmail() {
        when(usuarioRepository.existsByEmail(registerRequest.email())).thenReturn(true);

        assertThrows(ConflictException.class, () -> authService.register(registerRequest));
    }

    @Test
    void shouldLoginAndReturnJwt() {
        Usuario usuario = new Usuario();
        usuario.setId(UUID.randomUUID());
        usuario.setNome("Maria Silva");
        usuario.setEmail("maria@teste.com");
        usuario.setSenha("hash");
        usuario.setTelefone("31999999999");
        usuario.setTipo(TipoUsuario.CLIENTE);
        usuario.setDocumento("12345678901");

        var principal = new AuthenticatedUser(usuario);
        var authentication = new UsernamePasswordAuthenticationToken(principal, null, principal.getAuthorities());

        when(authenticationManager.authenticate(any(UsernamePasswordAuthenticationToken.class))).thenReturn(authentication);
        when(jwtService.generateToken(usuario)).thenReturn("jwt-token");
        when(jwtService.getExpirationInSeconds()).thenReturn(3600L);

        AuthResponse response = authService.login(new LoginRequest("maria@teste.com", "Senha@123"));

        assertEquals("jwt-token", response.token());
        assertEquals("Bearer", response.tipo());
        assertTrue(response.expiresIn() > 0);
        assertEquals("maria@teste.com", response.usuario().email());
    }
}
