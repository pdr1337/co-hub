package com.cohub.cohubapi.room.service;

import com.cohub.cohubapi.common.exception.ForbiddenException;
import com.cohub.cohubapi.common.exception.ResourceNotFoundException;
import com.cohub.cohubapi.common.response.ApiMessageResponse;
import com.cohub.cohubapi.room.dto.RecursoCreateRequest;
import com.cohub.cohubapi.room.dto.RoomCreateRequest;
import com.cohub.cohubapi.room.dto.RoomResponse;
import com.cohub.cohubapi.room.entity.Recurso;
import com.cohub.cohubapi.room.entity.Sala;
import com.cohub.cohubapi.room.service.storage.RoomImageStorageService;
import com.cohub.cohubapi.room.repository.SalaRepository;
import com.cohub.cohubapi.user.entity.TipoUsuario;
import com.cohub.cohubapi.user.entity.Usuario;
import com.cohub.cohubapi.user.repository.UsuarioRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.web.multipart.MultipartFile;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class RoomServiceTest {

    @Mock
    private SalaRepository salaRepository;

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private RoomImageStorageService roomImageStorageService;

    @InjectMocks
    private RoomService roomService;

    @Test
    void shouldCreateRoomWhenUserIsOwner() {
        Usuario usuario = new Usuario();
        usuario.setId(UUID.randomUUID());
        usuario.setEmail("dono@teste.com");
        usuario.setTipo(TipoUsuario.DONO);
        usuario.setNome("Dono Teste");
        when(usuarioRepository.findByEmail("dono@teste.com")).thenReturn(Optional.of(usuario));
        when(roomImageStorageService.store(any(MultipartFile.class))).thenReturn("/uploads/rooms/sala-premium.png");
        when(salaRepository.save(any(Sala.class))).thenAnswer(invocation -> {
            Sala sala = invocation.getArgument(0);
            if (sala.getId() == null) {
                sala.setId(UUID.randomUUID());
            }
            return sala;
        });

        RoomCreateRequest request = new RoomCreateRequest(
                "Sala Nova",
                8,
                "Sala de Reuniao",
                "Rua A, 123",
                "Centro",
                "Belo Horizonte",
                new BigDecimal("120.00"),
                "https://maps.google.com/?q=Sala+Nova",
                List.of(
                        new RecursoCreateRequest("Cafe", 2, new BigDecimal("15.00")),
                        new RecursoCreateRequest("Projetor", 1, new BigDecimal("60.00"))
                )
        );
        MockMultipartFile image = new MockMultipartFile("imagemSala", "room.png", "image/png", "png".getBytes());

        RoomResponse response = roomService.create(request, image, "dono@teste.com");

        assertNotNull(response.id());
        assertEquals("Sala Nova", response.nome());
        assertEquals(usuario.getId(), response.donoId());
        assertEquals("/uploads/rooms/sala-premium.png", response.imagemSalaUrl());
        assertEquals("https://maps.google.com/?q=Sala+Nova", response.mapaUrl());
        assertEquals(2, response.recursos().size());
        verify(salaRepository).save(org.mockito.ArgumentMatchers.any(Sala.class));
    }

    @Test
    void shouldRejectCreateRoomWhenUserIsNotOwner() {
        Usuario usuario = new Usuario();
        usuario.setEmail("cliente@teste.com");
        usuario.setTipo(TipoUsuario.CLIENTE);
        when(usuarioRepository.findByEmail("cliente@teste.com")).thenReturn(Optional.of(usuario));

        RoomCreateRequest request = new RoomCreateRequest(
                "Sala Nova",
                8,
                "Sala de Reuniao",
                "Rua A, 123",
                "Centro",
                "Belo Horizonte",
                new BigDecimal("120.00"),
                null,
                List.of()
        );
        MockMultipartFile image = new MockMultipartFile("imagemSala", "room.png", "image/png", "png".getBytes());

        assertThrows(ForbiddenException.class, () -> roomService.create(request, image, "cliente@teste.com"));
    }

    @Test
    void shouldListAllRoomsWithOwnerData() {
        Usuario dono = new Usuario();
        UUID ownerId = UUID.randomUUID();
        dono.setId(ownerId);
        dono.setNome("Dono Teste");

        Sala sala = new Sala();
        sala.setId(UUID.randomUUID());
        sala.setNome("Sala 01");
        sala.setCapacidade(4);
        sala.setTipo("Sala Compartilhada");
        sala.setRua("Rua A");
        sala.setBairro("Centro");
        sala.setCidade("BH");
        sala.setValorHora(new BigDecimal("50.00"));
        sala.setDono(dono);
        sala.setImagemSalaUrl("/uploads/rooms/sala-01.png");
        sala.setMapaUrl("https://maps.example.com/sala-01");

        when(salaRepository.findAll()).thenReturn(List.of(sala));

        List<RoomResponse> response = roomService.listAll();

        assertEquals(1, response.size());
        assertEquals(ownerId, response.getFirst().donoId());
        assertEquals("/uploads/rooms/sala-01.png", response.getFirst().imagemSalaUrl());
    }

    @Test
    void shouldReturnRoomById() {
        Usuario dono = new Usuario();
        UUID ownerId = UUID.randomUUID();
        UUID roomId = UUID.randomUUID();
        dono.setId(ownerId);
        dono.setNome("Dono Teste");

        Sala sala = new Sala();
        sala.setId(roomId);
        sala.setNome("Sala 01");
        sala.setCapacidade(4);
        sala.setTipo("Sala Compartilhada");
        sala.setRua("Rua A");
        sala.setBairro("Centro");
        sala.setCidade("BH");
        sala.setValorHora(new BigDecimal("50.00"));
        sala.setDono(dono);
        sala.setImagemSalaUrl("/uploads/rooms/sala-01.png");
        sala.setMapaUrl("https://maps.example.com/sala-01");
        sala.setRecursos(List.of(createResource(sala, "Cafe", 2, "20.00")));

        when(salaRepository.findByIdWithDetails(roomId)).thenReturn(Optional.of(sala));

        RoomResponse response = roomService.findById(roomId);

        assertEquals(roomId, response.id());
        assertEquals(ownerId, response.donoId());
        assertEquals(1, response.recursos().size());
    }

    @Test
    void shouldDeleteRoomWhenUserIsOwner() {
        UUID roomId = UUID.randomUUID();
        Usuario usuario = new Usuario();
        UUID ownerId = UUID.randomUUID();
        usuario.setId(ownerId);
        usuario.setEmail("dono@teste.com");
        usuario.setTipo(TipoUsuario.DONO);

        Sala sala = new Sala();
        sala.setId(roomId);
        sala.setDono(usuario);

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
        usuario.setId(UUID.randomUUID());
        usuario.setEmail("dono@teste.com");
        usuario.setTipo(TipoUsuario.DONO);

        when(usuarioRepository.findByEmail("dono@teste.com")).thenReturn(Optional.of(usuario));
        when(salaRepository.findById(roomId)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> roomService.deleteById(roomId, "dono@teste.com"));
    }

    @Test
    void shouldRejectDeleteWhenRoomBelongsToAnotherOwner() {
        UUID roomId = UUID.randomUUID();

        Usuario authenticatedOwner = new Usuario();
        authenticatedOwner.setId(UUID.randomUUID());
        authenticatedOwner.setEmail("dono@teste.com");
        authenticatedOwner.setTipo(TipoUsuario.DONO);

        Usuario anotherOwner = new Usuario();
        anotherOwner.setId(UUID.randomUUID());
        anotherOwner.setEmail("outro@teste.com");
        anotherOwner.setTipo(TipoUsuario.DONO);

        Sala sala = new Sala();
        sala.setId(roomId);
        sala.setDono(anotherOwner);

        when(usuarioRepository.findByEmail("dono@teste.com")).thenReturn(Optional.of(authenticatedOwner));
        when(salaRepository.findById(roomId)).thenReturn(Optional.of(sala));

        assertThrows(ForbiddenException.class, () -> roomService.deleteById(roomId, "dono@teste.com"));
    }

    private Recurso createResource(Sala sala, String nome, int quantidade, String valor) {
        Recurso recurso = new Recurso();
        recurso.setSala(sala);
        recurso.setNome(nome);
        recurso.setQuantidade(quantidade);
        recurso.setValor(new BigDecimal(valor));
        return recurso;
    }
}
