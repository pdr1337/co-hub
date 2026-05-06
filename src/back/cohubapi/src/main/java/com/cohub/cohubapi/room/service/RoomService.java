package com.cohub.cohubapi.room.service;

import com.cohub.cohubapi.common.exception.ForbiddenException;
import com.cohub.cohubapi.common.exception.ResourceNotFoundException;
import com.cohub.cohubapi.common.response.ApiMessageResponse;
import com.cohub.cohubapi.room.dto.RoomResponse;
import com.cohub.cohubapi.room.entity.Sala;
import com.cohub.cohubapi.room.mapper.RoomMapper;
import com.cohub.cohubapi.room.repository.SalaRepository;
import com.cohub.cohubapi.user.entity.TipoUsuario;
import com.cohub.cohubapi.user.entity.Usuario;
import com.cohub.cohubapi.user.repository.UsuarioRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class RoomService {

    private final SalaRepository salaRepository;
    private final UsuarioRepository usuarioRepository;

    public RoomService(SalaRepository salaRepository, UsuarioRepository usuarioRepository) {
        this.salaRepository = salaRepository;
        this.usuarioRepository = usuarioRepository;
    }

    @Transactional(readOnly = true)
    public List<RoomResponse> listAll() {
        return salaRepository.findAll()
                .stream()
                .map(RoomMapper::toResponse)
                .toList();
    }

    @Transactional
    public ApiMessageResponse deleteById(UUID id, String email) {
        Usuario usuario = usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario nao encontrado."));

        if (usuario.getTipo() != TipoUsuario.DONO) {
            throw new ForbiddenException("Apenas donos podem excluir salas.");
        }

        Sala sala = salaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sala nao encontrada."));

        salaRepository.delete(sala);
        return new ApiMessageResponse("Sala excluida com sucesso.");
    }
}
