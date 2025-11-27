package com.flowbank.backend.service;

import com.flowbank.backend.model.Transaction;
import com.flowbank.backend.model.Usuario;
import com.flowbank.backend.repository.TransactionRepository;
import com.flowbank.backend.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
public class TransactionService {

    private static final Logger logger = LoggerFactory.getLogger(TransactionService.class);

    private final TransactionRepository transactionRepository;
    private final UsuarioRepository usuarioRepository;

    @Autowired
    public TransactionService(TransactionRepository transactionRepository, UsuarioRepository usuarioRepository) {
        this.transactionRepository = transactionRepository;
        this.usuarioRepository = usuarioRepository;
    }

    public Transaction saveTransaction(Transaction transaction) {

        Optional<Usuario> usuarioOpt = usuarioRepository.findByEmail(transaction.getUserEmail());
        if (usuarioOpt.isEmpty()) {
            throw new IllegalArgumentException("Usuário não encontrado");
        }

        Usuario usuario = usuarioOpt.get();

        BigDecimal saldoAtual = usuario.getBalance() == null ? BigDecimal.ZERO : usuario.getBalance();
        BigDecimal valor = transaction.getAmount();

        
        saldoAtual = saldoAtual.add(valor);

        usuario.setBalance(saldoAtual);
        usuarioRepository.save(usuario);

        return transactionRepository.save(transaction);
    }

    public List<Transaction> getTransactionsByUserEmail(String userEmail) {
        return transactionRepository.findByUserEmail(userEmail);
    }

    public BigDecimal getUserBalance(String userEmail) {
        return usuarioRepository.findByEmail(userEmail)
                .map(Usuario::getBalance)
                .orElse(BigDecimal.ZERO);
    }
}
