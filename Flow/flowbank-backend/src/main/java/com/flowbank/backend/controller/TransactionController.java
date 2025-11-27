package com.flowbank.backend.controller;

import com.flowbank.backend.model.Transaction;
import com.flowbank.backend.service.TransactionService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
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

    private String resolveUserEmail(HttpServletRequest request) {
        String email = request.getHeader("X-User-Email");
        return (email == null || email.isBlank()) ? null : email;
    }

    
    @GetMapping("/balance")
    public ResponseEntity<?> getBalance(HttpServletRequest request) {

        String userEmail = resolveUserEmail(request);
        if (userEmail == null) {
            return ResponseEntity.status(401).body(Collections.singletonMap("error", "Usuário não autenticado"));
        }

        BigDecimal balance = transactionService.getUserBalance(userEmail);
        return ResponseEntity.ok(Collections.singletonMap("balance", balance));
    }

    
    @PostMapping
    public ResponseEntity<?> createTransaction(@RequestBody Transaction transaction,
                                               HttpServletRequest request) {

        String userEmail = resolveUserEmail(request);
        if (userEmail == null) {
            return ResponseEntity.status(401).body(Collections.singletonMap("error", "Usuário não autenticado."));
        }

        transaction.setUserEmail(userEmail);
        transaction.setDate(OffsetDateTime.now(ZoneOffset.of("-03:00")));

        try {
            transactionService.saveTransaction(transaction);
            BigDecimal updatedBalance = transactionService.getUserBalance(userEmail);

            return ResponseEntity.ok(Collections.singletonMap("updatedBalance", updatedBalance));

        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(Collections.singletonMap("error", ex.getMessage()));
        }
    }

    
    @PostMapping("/pix")
    public ResponseEntity<?> createPixTransaction(@RequestBody Transaction transaction,
                                                  HttpServletRequest request) {

        String userEmail = resolveUserEmail(request);
        if (userEmail == null) {
            return ResponseEntity.status(401).body(Collections.singletonMap("error", "Usuário não autenticado."));
        }

        transaction.setUserEmail(userEmail);
        transaction.setDate(OffsetDateTime.now(ZoneOffset.of("-03:00")));

        try {
            transactionService.saveTransaction(transaction);
            BigDecimal updatedBalance = transactionService.getUserBalance(userEmail);

            return ResponseEntity.ok(Collections.singletonMap("updatedBalance", updatedBalance));

        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(Collections.singletonMap("error", ex.getMessage()));
        }
    }

    
    @GetMapping("/{userEmail}")
    public ResponseEntity<List<Transaction>> getTransactionsByUserEmail(@PathVariable String userEmail) {
        return ResponseEntity.ok(transactionService.getTransactionsByUserEmail(userEmail));
    }

   
    @GetMapping("/me")
    public ResponseEntity<List<Transaction>> getMyTransactions(HttpServletRequest request) {

        String userEmail = resolveUserEmail(request);

        if (userEmail == null) {
            return ResponseEntity.status(401).body(Collections.emptyList());
        }

        return ResponseEntity.ok(transactionService.getTransactionsByUserEmail(userEmail));
    }
}
