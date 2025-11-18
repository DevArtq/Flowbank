package com.flowbank.backend.controller;

import com.flowbank.backend.model.Transaction;
import com.flowbank.backend.service.TransactionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import java.math.BigDecimal;
import java.util.Collections;
import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private static final Logger logger = LoggerFactory.getLogger(TransactionController.class);

    private final TransactionService transactionService;

    @Autowired
    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @PostMapping
    public ResponseEntity<?> createTransaction(@RequestBody Transaction transaction) {
        logger.info("Recebendo transação: {}", transaction);
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String userEmail = authentication != null ? authentication.getName() : null;
        if (userEmail == null || userEmail.isEmpty()) {
            logger.warn("Não foi possível obter o email do usuário autenticado.");
            return ResponseEntity.status(401).body(Collections.singletonMap("error", "Usuário não autenticado."));
        }
        transaction.setUserEmail(userEmail);
        Transaction savedTransaction = transactionService.saveTransaction(transaction);
        BigDecimal updatedBalance = transactionService.getUserBalance(userEmail);
        logger.info("Transação salva com sucesso: {}", savedTransaction);
        return ResponseEntity.ok(Collections.singletonMap("updatedBalance", updatedBalance));
    }

    @GetMapping("/{userEmail}")
    public ResponseEntity<List<Transaction>> getTransactionsByUserEmail(@PathVariable String userEmail) {
        List<Transaction> transactions = transactionService.getTransactionsByUserEmail(userEmail);
        return ResponseEntity.ok(transactions);
    }

    @PostMapping("/pix")
    public ResponseEntity<Transaction> createPixTransaction(@RequestBody Transaction transaction) {
        logger.info("Recebendo solicitação para criar transação Pix: {}", transaction);
        if (!"pix".equalsIgnoreCase(transaction.getType())) {
            logger.warn("Tipo de transação inválido: {}", transaction.getType());
            return ResponseEntity.badRequest().build();
        }
        Transaction savedTransaction = transactionService.saveTransaction(transaction);
        logger.info("Transação Pix salva com sucesso: {}", savedTransaction);
        return ResponseEntity.ok(savedTransaction);
    }

    @GetMapping("/me")
    public ResponseEntity<List<Transaction>> getMyTransactions() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String userEmail = authentication != null ? authentication.getName() : null;
        if (userEmail == null || userEmail.isEmpty()) {
            logger.warn("Não foi possível obter o email do usuário autenticado.");
            return ResponseEntity.status(401).body(Collections.emptyList());
        }
        List<Transaction> transactions = transactionService.getTransactionsByUserEmail(userEmail);
        return ResponseEntity.ok(transactions);
    }
}