package com.cohub.cohubapi.user.entity;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum TipoUsuario {
    CLIENTE("Cliente"),
    DONO("Dono");

    private final String valor;

    TipoUsuario(String valor) {
        this.valor = valor;
    }

    @JsonValue
    public String getValor() {
        return valor;
    }

    @JsonCreator
    public static TipoUsuario from(String value) {
        for (TipoUsuario tipo : values()) {
            if (tipo.valor.equalsIgnoreCase(value) || tipo.name().equalsIgnoreCase(value)) {
                return tipo;
            }
        }

        throw new IllegalArgumentException("Tipo de usuario invalido: " + value);
    }
}
