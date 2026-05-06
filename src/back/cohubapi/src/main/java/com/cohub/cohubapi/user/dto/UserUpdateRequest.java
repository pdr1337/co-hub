package com.cohub.cohubapi.user.dto;

import com.cohub.cohubapi.user.entity.TipoUsuario;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record UserUpdateRequest(
        @NotBlank(message = "O nome é obrigatório.")
        String nome,

        @NotBlank(message = "O telefone é obrigatório.")
        @Size(max = 20, message = "O telefone deve ter no máximo 20 caracteres.")
        String telefone,

        @NotBlank(message = "O documento é obrigatório.")
        @Size(max = 20, message = "O documento deve ter no máximo 20 caracteres.")
        String documento,

        @NotBlank(message = "O email é obrigatório.")
        @Email(message = "Email com formato inválido.")
        String email,

        @NotNull(message = "O tipo de usuário é obrigatório.")
        TipoUsuario tipo
) {
}
