package com.cohub.cohubapi.pagamento.controller;

import com.cohub.cohubapi.pagamento.dto.CheckoutBrickPagamentoRequest;
import com.cohub.cohubapi.pagamento.dto.PagamentoCreateRequest;
import com.cohub.cohubapi.pagamento.dto.PagamentoResponse;
import com.cohub.cohubapi.pagamento.service.PagamentoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/pagamentos")
public class PagamentoController {

    private final PagamentoService pagamentoService;

    public PagamentoController(PagamentoService pagamentoService) {
        this.pagamentoService = pagamentoService;
    }

    @PostMapping
    public ResponseEntity<PagamentoResponse> create(@Valid @RequestBody PagamentoCreateRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(pagamentoService.registrar(request));
    }

    @PostMapping("/checkout-bricks")
    public ResponseEntity<PagamentoResponse> createCheckoutBrick(
            @Valid @RequestBody CheckoutBrickPagamentoRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(pagamentoService.registrarCheckoutBrick(request));
    }
}
