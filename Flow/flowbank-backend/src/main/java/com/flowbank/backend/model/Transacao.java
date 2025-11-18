
package com.flowbank.backend.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Transacao {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double valor;
    private String tipo; // exemplo: "entrada", "saida", "pix", etc.
    private LocalDateTime data;

    private String usuarioEmail; // Relaciona pelo email do usuário

    public Transacao() {}

    public Transacao(Double valor, String tipo, LocalDateTime data, String usuarioEmail) {
        this.valor = valor;
        this.tipo = tipo;
        this.data = data;
        this.usuarioEmail = usuarioEmail;
    }

    public Long getId() { return id; }
    public Double getValor() { return valor; }
    public void setValor(Double valor) { this.valor = valor; }
    public String getTipo() { return tipo; }
    public void setTipo(String tipo) { this.tipo = tipo; }
    public LocalDateTime getData() { return data; }
    public void setData(LocalDateTime data) { this.data = data; }
    public String getUsuarioEmail() { return usuarioEmail; }
    public void setUsuarioEmail(String usuarioEmail) { this.usuarioEmail = usuarioEmail; }
}
