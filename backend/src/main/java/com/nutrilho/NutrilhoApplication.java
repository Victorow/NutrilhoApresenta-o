package com.nutrilho;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing
public class NutrilhoApplication {

    public static void main(String[] args) {
        SpringApplication.run(NutrilhoApplication.class, args);
    }
}
