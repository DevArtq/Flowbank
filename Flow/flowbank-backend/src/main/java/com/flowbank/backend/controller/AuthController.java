package com.flowbank.backend.controller;

import com.flowbank.backend.dto.LoginRequest;
import com.flowbank.backend.dto.RegisterRequest;
import com.flowbank.backend.dto.UsuarioResponse;
import com.flowbank.backend.service.UsuarioService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private static final Logger logger = LoggerFactory.getLogger(AuthController.class);
    private final UsuarioService service;

    public AuthController(UsuarioService service) { this.service = service; }

    @PostMapping("/register")
    public ResponseEntity<UsuarioResponse> register(@Valid @RequestBody RegisterRequest req) {
        UsuarioResponse resp = service.register(req);
        return ResponseEntity.ok(resp);
    }

    @PostMapping("/login")
    public ResponseEntity<UsuarioResponse> login(@Valid @RequestBody LoginRequest req) {
        logger.info("Recebendo solicitação de login para o email: {}", req.getEmail());
        UsuarioResponse resp = service.login(req.getEmail(), req.getSenha());
        logger.info("Login realizado com sucesso para o email: {}", req.getEmail());
        return ResponseEntity.ok(resp);
    }
}
