package com.nutrilho.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class ProgressRecordRequest {
    
    @NotNull(message = "Data é obrigatória")
    private LocalDate date;
    
    private Double weight;
    
    private Double height;
    
    private Double waist;
    
    private Double hip;
    
    private Double arm;
    
    private Double leg;
    
    private Double chest;
    
    private Double bodyFat;
    
    private Double muscleMass;
    
    private String notes;
}
