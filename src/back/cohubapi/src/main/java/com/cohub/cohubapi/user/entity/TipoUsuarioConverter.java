package com.cohub.cohubapi.user.entity;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

@Converter(autoApply = true)
public class TipoUsuarioConverter implements AttributeConverter<TipoUsuario, String> {

    @Override
    public String convertToDatabaseColumn(TipoUsuario tipoUsuario) {
        return tipoUsuario == null ? null : tipoUsuario.getValor();
    }

    @Override
    public TipoUsuario convertToEntityAttribute(String value) {
        return value == null ? null : TipoUsuario.from(value);
    }
}
