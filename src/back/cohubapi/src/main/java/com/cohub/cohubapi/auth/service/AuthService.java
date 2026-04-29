package com.cohub.cohubapi.auth.service;

import com.cohub.cohubapi.auth.dto.AuthResponse;
import com.cohub.cohubapi.auth.dto.LoginRequest;
import com.cohub.cohubapi.auth.dto.RegisterRequest;
import com.cohub.cohubapi.common.exception.ConflictException;
import com.cohub.cohubapi.common.response.ApiMessageResponse;
import com.cohub.cohubapi.security.AuthenticatedUser;
import com.cohub.cohubapi.security.JwtService;
import com.cohub.cohubapi.user.entity.Usuario;
import com.cohub.cohubapi.user.mapper.UserMapper;
import com.cohub.cohubapi.user.repository.UsuarioRepository;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthService(
            UsuarioRepository usuarioRepository,
            org.springframework.security.crypto.password.PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtService jwtService
    ) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    @Transactional
    public com.cohub.cohubapi.user.dto.UserResponse register(RegisterRequest request) {
        if (usuarioRepository.existsByEmail(request.email())) {
            throw new ConflictException("Email ja cadastrado.");
        }

        if (usuarioRepository.existsByDocumento(request.documento())) {
            throw new ConflictException("Documento ja cadastrado.");
        }

        Usuario usuario = new Usuario();
        usuario.setNome(request.nome());
        usuario.setEmail(request.email().trim().toLowerCase());
        usuario.setSenha(passwordEncoder.encode(request.senha()));
        usuario.setTelefone(request.telefone());
        usuario.setTipo(request.tipo());
        usuario.setDocumento(request.documento());

        Usuario saved = usuarioRepository.save(usuario);
        return UserMapper.toResponse(saved);
    }

    public AuthResponse login(LoginRequest request) {
        var authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email().trim().toLowerCase(), request.senha())
        );

        AuthenticatedUser authenticatedUser = (AuthenticatedUser) authentication.getPrincipal();
        Usuario usuario = authenticatedUser.getUsuario();
        String token = jwtService.generateToken(usuario);

        return new AuthResponse(token, "Bearer", jwtService.getExpirationInSeconds(), UserMapper.toResponse(usuario));
    }

    public ApiMessageResponse logout() {
        return new ApiMessageResponse("Logout realizado com sucesso. Descarte o token no cliente.");
    }
}
