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
        logger.info("Salvando transação no banco de dados: {}", transaction);
        // Atualiza saldo do usuário
        Optional<Usuario> usuarioOpt = usuarioRepository.findByEmail(transaction.getUserEmail());
        if (usuarioOpt.isPresent()) {
            Usuario usuario = usuarioOpt.get();
            BigDecimal saldoAtual = usuario.getBalance();
            BigDecimal valor = BigDecimal.valueOf(transaction.getAmount());
            // Se for saída, subtrai; se for entrada, soma
            if ("saida".equalsIgnoreCase(transaction.getType()) || "pix".equalsIgnoreCase(transaction.getType())) {
                saldoAtual = saldoAtual.subtract(valor);
            } else {
                saldoAtual = saldoAtual.add(valor);
            }
            usuario.setBalance(saldoAtual);
            usuarioRepository.save(usuario);
        }
        Transaction savedTransaction = transactionRepository.save(transaction);
        logger.info("Transação salva com sucesso: {}", savedTransaction);
        return savedTransaction;
    }

    public List<Transaction> getTransactionsByUserEmail(String userEmail) {
        return transactionRepository.findByUserEmail(userEmail);
    }

    public BigDecimal getUserBalance(String userEmail) {
        Optional<Usuario> usuarioOpt = usuarioRepository.findByEmail(userEmail);
        if (usuarioOpt.isPresent()) {
            return usuarioOpt.get().getBalance();
        }
        return BigDecimal.ZERO;
    }
}