package com.cohub.cohubapi.room.service;

import com.cohub.cohubapi.common.exception.ForbiddenException;
import com.cohub.cohubapi.common.exception.ResourceNotFoundException;
import com.cohub.cohubapi.common.response.ApiMessageResponse;
import com.cohub.cohubapi.room.entity.Sala;
import com.cohub.cohubapi.room.repository.SalaRepository;
import com.cohub.cohubapi.user.entity.TipoUsuario;
import com.cohub.cohubapi.user.entity.Usuario;
import com.cohub.cohubapi.user.repository.UsuarioRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class RoomServiceTest {

    @Mock
    private SalaRepository salaRepository;

    @Mock
    private UsuarioRepository usuarioRepository;

    @InjectMocks
    private RoomService roomService;

    @Test
    void shouldDeleteRoomWhenUserIsOwner() {
        UUID roomId = UUID.randomUUID();
        Usuario usuario = new Usuario();
        usuario.setEmail("dono@teste.com");
        usuario.setTipo(TipoUsuario.DONO);

        Sala sala = new Sala();
        sala.setId(roomId);

        when(usuarioRepository.findByEmail("dono@teste.com")).thenReturn(Optional.of(usuario));
        when(salaRepository.findById(roomId)).thenReturn(Optional.of(sala));

        ApiMessageResponse response = roomService.deleteById(roomId, "dono@teste.com");

        verify(salaRepository).delete(sala);
        assertEquals("Sala excluida com sucesso.", response.message());
    }

    @Test
    void shouldRejectDeleteWhenUserIsNotOwner() {
        UUID roomId = UUID.randomUUID();
        Usuario usuario = new Usuario();
        usuario.setEmail("cliente@teste.com");
        usuario.setTipo(TipoUsuario.CLIENTE);

        when(usuarioRepository.findByEmail("cliente@teste.com")).thenReturn(Optional.of(usuario));

        assertThrows(ForbiddenException.class, () -> roomService.deleteById(roomId, "cliente@teste.com"));
    }

    @Test
    void shouldRejectDeletingUnknownRoom() {
        UUID roomId = UUID.randomUUID();
        Usuario usuario = new Usuario();
        usuario.setEmail("dono@teste.com");
        usuario.setTipo(TipoUsuario.DONO);

        when(usuarioRepository.findByEmail("dono@teste.com")).thenReturn(Optional.of(usuario));
        when(salaRepository.findById(roomId)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> roomService.deleteById(roomId, "dono@teste.com"));
    }
}
