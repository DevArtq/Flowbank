package com.flowbank.backend.service;

import com.flowbank.backend.dto.RegisterRequest;
import com.flowbank.backend.dto.UsuarioResponse;
import com.flowbank.backend.model.Usuario;
import com.flowbank.backend.repository.UsuarioRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.Optional;

@Service
public class UsuarioService {
    private final UsuarioRepository repository;
    private final BCryptPasswordEncoder passwordEncoder;

    public UsuarioService(UsuarioRepository repository, BCryptPasswordEncoder passwordEncoder) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
    }

    public UsuarioResponse register(RegisterRequest req) {
        if (repository.existsByEmail(req.getEmail())) {
            throw new IllegalArgumentException("Email já cadastrado");
        }

        Usuario u = new Usuario();
        u.setNome(req.getNome());
        u.setEmail(req.getEmail());
        u.setTelefone(req.getTelefone());
        try {
            u.setNascimento(LocalDate.parse(req.getNascimento()));
        } catch (DateTimeParseException ex) {
            throw new IllegalArgumentException("Formato de data inválido. Use yyyy-MM-dd");
        }
        u.setCpf(req.getCpf());
        u.setSenha(passwordEncoder.encode(req.getSenha()));
        u.setBalance(new BigDecimal("1000.00"));

        Usuario saved = repository.save(u);
        return toResponse(saved);
    }

    public UsuarioResponse login(String email, String senha) {
        Optional<Usuario> opt = repository.findByEmail(email);
        if (opt.isEmpty()) throw new IllegalArgumentException("Credenciais inválidas");
        Usuario u = opt.get();
        if (!passwordEncoder.matches(senha, u.getSenha())) throw new IllegalArgumentException("Credenciais inválidas");
        return toResponse(u);
    }

    private UsuarioResponse toResponse(Usuario u) {
        UsuarioResponse r = new UsuarioResponse();
        r.setId(u.getId());
        r.setNome(u.getNome());
        r.setEmail(u.getEmail());
        r.setTelefone(u.getTelefone());
        r.setNascimento(u.getNascimento() == null ? null : u.getNascimento().toString());
        r.setCpf(u.getCpf());
        r.setBalance(u.getBalance());
        return r;
    }
}
