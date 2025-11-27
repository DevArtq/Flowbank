package com.flowbank.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import jakarta.annotation.PostConstruct;
import java.util.TimeZone;

@SpringBootApplication
public class FlowbankBackendApplication {

    private static final Logger logger = LoggerFactory.getLogger(FlowbankBackendApplication.class);

    
    @PostConstruct
    public void init() {
        TimeZone.setDefault(TimeZone.getTimeZone("America/Sao_Paulo"));
        logger.info("⏰ Timezone configurado para America/Sao_Paulo");
    }

    public static void main(String[] args) {
        logger.info("Iniciando o servidor Flowbank Backend...");
        SpringApplication.run(FlowbankBackendApplication.class, args);
        logger.info("Servidor iniciado com sucesso.");
    }
}

