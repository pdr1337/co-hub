package com.cohub.cohubapi.user.service;

import com.cohub.cohubapi.common.exception.ResourceNotFoundException;
import com.cohub.cohubapi.common.response.ApiMessageResponse;
import com.cohub.cohubapi.user.dto.UserResponse;
import com.cohub.cohubapi.user.entity.Usuario;
import com.cohub.cohubapi.user.mapper.UserMapper;
import com.cohub.cohubapi.user.repository.UsuarioRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
public class UserService {

    private final UsuarioRepository usuarioRepository;

    public UserService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @Transactional(readOnly = true)
    public UserResponse getByEmail(String email) {
        return usuarioRepository.findByEmail(email)
                .map(UserMapper::toResponse)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario nao encontrado."));
    }

    @Transactional
    public ApiMessageResponse deleteById(UUID id) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario nao encontrado."));

        usuarioRepository.delete(usuario);
        return new ApiMessageResponse("Usuario deletado com sucesso.");
    }
}
