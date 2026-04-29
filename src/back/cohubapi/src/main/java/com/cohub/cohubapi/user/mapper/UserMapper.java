package com.cohub.cohubapi.user.mapper;

import com.cohub.cohubapi.user.dto.UserResponse;
import com.cohub.cohubapi.user.entity.Usuario;

public final class UserMapper {

    private UserMapper() {
    }

    public static UserResponse toResponse(Usuario usuario) {
        return new UserResponse(
                usuario.getId(),
                usuario.getNome(),
                usuario.getEmail(),
                usuario.getTelefone(),
                usuario.getTipo(),
                usuario.getDocumento()
        );
    }
}
