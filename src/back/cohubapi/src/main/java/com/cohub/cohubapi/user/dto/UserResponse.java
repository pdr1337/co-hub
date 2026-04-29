package com.cohub.cohubapi.user.dto;

import com.cohub.cohubapi.user.entity.TipoUsuario;

import java.util.UUID;

public record UserResponse(
        UUID id,
        String nome,
        String email,
        String telefone,
        TipoUsuario tipo,
        String documento
) {
}
