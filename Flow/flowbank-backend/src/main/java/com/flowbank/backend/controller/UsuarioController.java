package com.flowbank.backend.controller;

import com.flowbank.backend.dto.UsuarioResponse;
import com.flowbank.backend.model.Usuario;
import com.flowbank.backend.repository.UsuarioRepository;
import com.flowbank.backend.service.UsuarioService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/users")
public class UsuarioController {

    private final UsuarioService usuarioService;
    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    @Autowired
    public UsuarioController(
            UsuarioService usuarioService,
            UsuarioRepository usuarioRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.usuarioService = usuarioService;
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    
    @GetMapping
    public ResponseEntity<List<UsuarioResponse>> listAll() {
        List<UsuarioResponse> users = usuarioRepository.findAll()
                .stream()
                .map(usuarioService::mapToResponse)
                .collect(Collectors.toList());

        return ResponseEntity.ok(users);
    }

    
    @PutMapping("/{email}")
    public ResponseEntity<?> updateUser(
            @PathVariable String email,
            @RequestBody Usuario updates
    ) {

        Optional<Usuario> opt = usuarioRepository.findByEmail(email);
        if (opt.isEmpty()) {
            return ResponseEntity.status(404)
                    .body(Collections.singletonMap("error", "Usuário não encontrado"));
        }

        Usuario u = opt.get();

        // Atualiza telefone
        if (updates.getTelefone() != null) {
            u.setTelefone(updates.getTelefone());
        }

        // Atualiza senha (criptografada)
        if (updates.getSenha() != null && !updates.getSenha().isBlank()) {
            u.setSenha(passwordEncoder.encode(updates.getSenha()));
        }

        usuarioRepository.save(u);

        return ResponseEntity.ok(Collections.singletonMap("user", usuarioService.mapToResponse(u)));
    }

    
    @DeleteMapping("/{email}")
    public ResponseEntity<?> deleteUser(@PathVariable String email) {
        Optional<Usuario> opt = usuarioRepository.findByEmail(email);

        if (opt.isEmpty()) {
            return ResponseEntity.status(404)
                    .body(Collections.singletonMap("error", "Usuário não encontrado"));
        }

        usuarioRepository.delete(opt.get());

        return ResponseEntity.ok(Collections.singletonMap("success", true));
    }
}
