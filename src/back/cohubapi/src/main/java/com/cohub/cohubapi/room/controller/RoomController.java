package com.cohub.cohubapi.room.controller;

import com.cohub.cohubapi.common.response.ApiMessageResponse;
import com.cohub.cohubapi.room.dto.RoomCreateRequest;
import com.cohub.cohubapi.room.dto.RoomResponse;
import com.cohub.cohubapi.room.service.RoomService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/rooms")
public class RoomController {

    private final RoomService roomService;

    public RoomController(RoomService roomService) {
        this.roomService = roomService;
    }

    @GetMapping
    public List<RoomResponse> list() {
        return roomService.listAll();
    }

    @GetMapping("/{id}")
    public RoomResponse getById(@PathVariable UUID id) {
        return roomService.findById(id);
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<RoomResponse> create(
            @Valid @RequestPart("payload") RoomCreateRequest request,
            @RequestPart("imagemSala") MultipartFile imagemSala,
            Authentication authentication
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(roomService.create(request, imagemSala, authentication.getName()));
    }

    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<RoomResponse> update(
            @PathVariable UUID id,
            @Valid @RequestPart("payload") RoomCreateRequest request,
            @RequestPart(value = "imagemSala", required = false) MultipartFile imagemSala,
            Authentication authentication
    ) {
        return ResponseEntity.ok(roomService.update(id, request, imagemSala, authentication.getName()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiMessageResponse> delete(@PathVariable UUID id, Authentication authentication) {
        return ResponseEntity.ok(roomService.deleteById(id, authentication.getName()));
    }
}
