package com.cohub.cohubapi.pendencia.controller;

import com.cohub.cohubapi.pendencia.dto.PendenciaCreateRequest;
import com.cohub.cohubapi.pendencia.dto.PendenciaResponse;
import com.cohub.cohubapi.pendencia.service.PendenciaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/pendencias")
public class PendenciaController {

    private final PendenciaService pendenciaService;

    public PendenciaController(PendenciaService pendenciaService) {
        this.pendenciaService = pendenciaService;
    }

    @PostMapping
    public ResponseEntity<PendenciaResponse> create(@Valid @RequestBody PendenciaCreateRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(pendenciaService.registrar(request));
    }
}
