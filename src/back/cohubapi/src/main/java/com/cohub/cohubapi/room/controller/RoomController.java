package com.cohub.cohubapi.room.controller;

import com.cohub.cohubapi.common.response.ApiMessageResponse;
import com.cohub.cohubapi.room.dto.RoomResponse;
import com.cohub.cohubapi.room.service.RoomService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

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

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiMessageResponse> delete(@PathVariable UUID id, Authentication authentication) {
        return ResponseEntity.ok(roomService.deleteById(id, authentication.getName()));
    }
}
