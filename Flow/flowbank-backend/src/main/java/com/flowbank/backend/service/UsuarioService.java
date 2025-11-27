package com.flowbank.backend.service;

import com.flowbank.backend.dto.RegisterRequest;
import com.flowbank.backend.dto.UsuarioResponse;
import com.flowbank.backend.model.Usuario;
import com.flowbank.backend.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.Optional;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    @Autowired
    public UsuarioService(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public UsuarioResponse register(RegisterRequest req) {
        if (usuarioRepository.existsByEmail(req.getEmail())) {
            throw new IllegalArgumentException("Email já cadastrado");
        }

        Usuario u = new Usuario();
        u.setNome(req.getNome());
        u.setEmail(req.getEmail());
        u.setTelefone(req.getTelefone());
        u.setNascimento(req.getNascimento());
        u.setCpf(req.getCpf());
        
        u.setSenha(passwordEncoder.encode(req.getSenha()));
        
        if (u.getBalance() == null) {
            u.setBalance(BigDecimal.valueOf(1000.00)); 
        }
        Usuario saved = usuarioRepository.save(u);

        return mapToResponse(saved);
    }

    public UsuarioResponse login(String email, String senha) {
        Optional<Usuario> opt = usuarioRepository.findByEmail(email);
        if (opt.isEmpty()) {
            throw new IllegalArgumentException("Usuário não encontrado");
        }
        Usuario u = opt.get();
        if (!passwordEncoder.matches(senha, u.getSenha())) {
            throw new IllegalArgumentException("Senha inválida");
        }
        return mapToResponse(u);
    }

    public UsuarioResponse mapToResponse(Usuario u) {
        return new UsuarioResponse(
                u.getId(),
                u.getNome(),
                u.getEmail(),
                u.getTelefone(),
                u.getNascimento(),
                u.getCpf(),
                u.getBalance()
        );
    }
}

