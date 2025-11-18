package com.flowbank.backend.repository;

import com.flowbank.backend.model.Transacao;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TransacaoRepository extends JpaRepository<Transacao, Long> {
    List<Transacao> findByUsuarioEmail(String usuarioEmail);
}
