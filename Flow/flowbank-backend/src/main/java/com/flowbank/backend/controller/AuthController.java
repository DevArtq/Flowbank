package com.flowbank.backend.controller;

import com.flowbank.backend.dto.LoginRequest;
import com.flowbank.backend.dto.RegisterRequest;
import com.flowbank.backend.dto.UsuarioResponse;
import com.flowbank.backend.service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UsuarioService usuarioService;

    @Autowired
    public AuthController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @PostMapping("/register")
    public ResponseEntity<UsuarioResponse> register(@RequestBody RegisterRequest req) {
        return ResponseEntity.ok(usuarioService.register(req));
    }

    @PostMapping("/login")
    public ResponseEntity<UsuarioResponse> login(@RequestBody LoginRequest req) {
        return ResponseEntity.ok(usuarioService.login(req.getEmail(), req.getSenha()));
    }
}
