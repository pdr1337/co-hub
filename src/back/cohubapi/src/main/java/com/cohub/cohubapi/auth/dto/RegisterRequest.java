package com.cohub.cohubapi.auth.dto;

import com.cohub.cohubapi.user.entity.TipoUsuario;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
        @NotBlank(message = "Nome e obrigatorio.")
        @Size(max = 100, message = "Nome deve ter no maximo 100 caracteres.")
        String nome,

        @NotBlank(message = "Email e obrigatorio.")
        @Email(message = "Email invalido.")
        @Size(max = 100, message = "Email deve ter no maximo 100 caracteres.")
        String email,

        @NotBlank(message = "Senha e obrigatoria.")
        @Size(min = 8, max = 100, message = "Senha deve ter entre 8 e 100 caracteres.")
        String senha,

        @NotBlank(message = "Telefone e obrigatorio.")
        @Size(max = 20, message = "Telefone deve ter no maximo 20 caracteres.")
        @Pattern(regexp = "^[0-9()+\\-\\s]+$", message = "Telefone invalido.")
        String telefone,

        @NotNull(message = "Tipo de usuario e obrigatorio.")
        TipoUsuario tipo,

        @NotBlank(message = "Documento e obrigatorio.")
        @Size(max = 20, message = "Documento deve ter no maximo 20 caracteres.")
        @Pattern(regexp = "^[0-9./\\-]+$", message = "Documento invalido.")
        String documento
) {
}
