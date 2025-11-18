package com.flowbank.backend.service;

import com.flowbank.backend.model.Transacao;
import com.flowbank.backend.repository.TransacaoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TransacaoService {
    @Autowired
    private TransacaoRepository transacaoRepository;

    public List<Transacao> listarPorUsuarioEmail(String usuarioEmail) {
        return transacaoRepository.findByUsuarioEmail(usuarioEmail);
    }

    public Transacao salvar(Transacao transacao) {
        if (transacao.getUsuarioEmail() == null || transacao.getUsuarioEmail().isEmpty()) {
            throw new IllegalArgumentException("usuarioEmail não pode ser nulo ou vazio");
        }
        System.out.println("Salvando transação para: " + transacao.getUsuarioEmail() + " | valor: " + transacao.getValor() + " | tipo: " + transacao.getTipo());
        return transacaoRepository.save(transacao);
    }
}
