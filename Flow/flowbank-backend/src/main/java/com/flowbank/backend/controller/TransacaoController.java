package com.flowbank.backend.controller;

import com.flowbank.backend.model.Transacao;
import com.flowbank.backend.service.TransacaoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/transacoes")
public class TransacaoController {
    @Autowired
    private TransacaoService transacaoService;

    @GetMapping("/{email}")
    public List<Transacao> listarPorUsuarioEmail(@PathVariable String email) {
        return transacaoService.listarPorUsuarioEmail(email);
    }

    @PostMapping
    public Transacao criarTransacao(@RequestBody Transacao transacao) {
        return transacaoService.salvar(transacao);
    }
}
