package com.cohub.cohubapi.room.service;

import com.cohub.cohubapi.common.exception.ForbiddenException;
import com.cohub.cohubapi.common.exception.ResourceNotFoundException;
import com.cohub.cohubapi.common.response.ApiMessageResponse;
import com.cohub.cohubapi.room.dto.RecursoCreateRequest;
import com.cohub.cohubapi.room.dto.RoomCreateRequest;
import com.cohub.cohubapi.room.dto.RoomResponse;
import com.cohub.cohubapi.room.entity.Recurso;
import com.cohub.cohubapi.room.entity.Sala;
import com.cohub.cohubapi.room.mapper.RoomMapper;
import com.cohub.cohubapi.room.repository.SalaRepository;
import com.cohub.cohubapi.room.service.storage.RoomImageStorageService;
import com.cohub.cohubapi.user.entity.TipoUsuario;
import com.cohub.cohubapi.user.entity.Usuario;
import com.cohub.cohubapi.user.repository.UsuarioRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

@Service
public class RoomService {

    private final SalaRepository salaRepository;
    private final UsuarioRepository usuarioRepository;
    private final RoomImageStorageService roomImageStorageService;

    public RoomService(
            SalaRepository salaRepository,
            UsuarioRepository usuarioRepository,
            RoomImageStorageService roomImageStorageService
    ) {
        this.salaRepository = salaRepository;
        this.usuarioRepository = usuarioRepository;
        this.roomImageStorageService = roomImageStorageService;
    }

    @Transactional(readOnly = true)
    public List<RoomResponse> listAll() {
        return salaRepository.findAll()
                .stream()
                .map(RoomMapper::toSummaryResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public RoomResponse findById(UUID id) {
        Sala sala = salaRepository.findByIdWithDetails(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sala nao encontrada."));
        return RoomMapper.toDetailedResponse(sala);
    }

    @Transactional
    public RoomResponse create(RoomCreateRequest request, MultipartFile imagemSala, String email) {
        Usuario usuario = usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario nao encontrado."));

        if (usuario.getTipo() != TipoUsuario.DONO) {
            throw new ForbiddenException("Apenas donos podem cadastrar salas.");
        }

        Sala sala = new Sala();
        sala.setDono(usuario);
        sala.setNome(request.nome().trim());
        sala.setCapacidade(request.capacidade());
        sala.setTipo(request.tipo().trim());
        sala.setRua(request.ruaComplemento().trim());
        sala.setBairro(request.bairro().trim());
        sala.setCidade(request.cidade().trim());
        sala.setValorHora(request.valorHora());
        sala.setImagemSalaUrl(roomImageStorageService.store(imagemSala));
        sala.setMapaUrl(trimToNull(request.mapaUrl()));
        sala.setRecursos(request.recursos().stream().map(this::toEntity).toList());

        Sala saved = salaRepository.save(sala);
        return RoomMapper.toDetailedResponse(saved);
    }

    @Transactional
    public RoomResponse update(UUID id, RoomCreateRequest request, MultipartFile imagemSala, String email) {
        Usuario usuario = usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario nao encontrado."));

        if (usuario.getTipo() != TipoUsuario.DONO) {
            throw new ForbiddenException("Apenas donos podem editar salas.");
        }

        Sala sala = salaRepository.findByIdWithDetails(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sala nao encontrada."));

        if (!sala.getDono().getId().equals(usuario.getId())) {
            throw new ForbiddenException("Voce nao pode editar uma sala de outro dono.");
        }

        sala.setNome(request.nome().trim());
        sala.setCapacidade(request.capacidade());
        sala.setTipo(request.tipo().trim());
        sala.setRua(request.ruaComplemento().trim());
        sala.setBairro(request.bairro().trim());
        sala.setCidade(request.cidade().trim());
        sala.setValorHora(request.valorHora());
        sala.setMapaUrl(trimToNull(request.mapaUrl()));

        if (imagemSala != null && !imagemSala.isEmpty()) {
            sala.setImagemSalaUrl(roomImageStorageService.store(imagemSala));
        }

        sala.setRecursos(request.recursos().stream().map(this::toEntity).toList());

        Sala saved = salaRepository.save(sala);
        return RoomMapper.toDetailedResponse(saved);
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

        if (!sala.getDono().getId().equals(usuario.getId())) {
            throw new ForbiddenException("Voce nao pode excluir uma sala de outro dono.");
        }

        salaRepository.delete(sala);
        return new ApiMessageResponse("Sala excluida com sucesso.");
    }

    private Recurso toEntity(RecursoCreateRequest request) {
        Recurso recurso = new Recurso();
        recurso.setNome(request.nome().trim());
        recurso.setQuantidade(request.quantidade());
        recurso.setValor(request.valor());
        return recurso;
    }

    private String trimToNull(String value) {
        if (value == null) {
            return null;
        }

        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}
