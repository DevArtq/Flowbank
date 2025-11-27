package com.flowbank.backend.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public class UsuarioResponse {
    private Long id;
    private String nome;
    private String email;
    private String telefone;
    private LocalDate nascimento;
    private String cpf;
    private BigDecimal balance;

    public UsuarioResponse() {}

    public UsuarioResponse(Long id, String nome, String email, String telefone, LocalDate nascimento, String cpf, BigDecimal balance) {
        this.id = id;
        this.nome = nome;
        this.email = email;
        this.telefone = telefone;
        this.nascimento = nascimento;
        this.cpf = cpf;
        this.balance = balance;
    }

    // getters / setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getTelefone() { return telefone; }
    public void setTelefone(String telefone) { this.telefone = telefone; }
    public LocalDate getNascimento() { return nascimento; }
    public void setNascimento(LocalDate nascimento) { this.nascimento = nascimento; }
    public String getCpf() { return cpf; }
    public void setCpf(String cpf) { this.cpf = cpf; }
    public BigDecimal getBalance() { return balance; }
    public void setBalance(BigDecimal balance) { this.balance = balance; }
}

