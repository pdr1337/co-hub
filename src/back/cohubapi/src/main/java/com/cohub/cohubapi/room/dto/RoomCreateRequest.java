package com.cohub.cohubapi.room.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import jakarta.validation.Valid;

import java.math.BigDecimal;
import java.util.List;

public record RoomCreateRequest(
        @NotBlank(message = "Nome da sala e obrigatorio.")
        @Size(max = 100, message = "Nome da sala deve ter no maximo 100 caracteres.")
        String nome,

        @NotNull(message = "Capacidade e obrigatoria.")
        @Min(value = 1, message = "Capacidade deve ser maior que zero.")
        Integer capacidade,

        @NotBlank(message = "Tipo da sala e obrigatorio.")
        @Size(max = 50, message = "Tipo da sala deve ter no maximo 50 caracteres.")
        String tipo,

        @NotBlank(message = "Rua/complemento e obrigatorio.")
        @Size(max = 120, message = "Rua/complemento deve ter no maximo 120 caracteres.")
        String ruaComplemento,

        @NotBlank(message = "Bairro e obrigatorio.")
        @Size(max = 100, message = "Bairro deve ter no maximo 100 caracteres.")
        String bairro,

        @NotBlank(message = "Cidade e obrigatoria.")
        @Size(max = 100, message = "Cidade deve ter no maximo 100 caracteres.")
        String cidade,

        @NotNull(message = "Valor por hora e obrigatorio.")
        @DecimalMin(value = "0.01", message = "Valor por hora deve ser maior que zero.")
        BigDecimal valorHora,

        @Size(max = 500, message = "URL do mapa deve ter no maximo 500 caracteres.")
        String mapaUrl,

        @NotNull(message = "Lista de recursos e obrigatoria.")
        List<@Valid RecursoCreateRequest> recursos
) {
}
