package com.nutrilho.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class MealPlanRequest {
    
    private String patientId;
    
    @NotBlank(message = "Nome do plano é obrigatório")
    private String name;
    
    private String description;
    
    @NotNull(message = "Data de início é obrigatória")
    private LocalDate startDate;
    
    private LocalDate endDate;
    
    private Integer targetCalories;
    
    private Double targetProtein;
    
    private Double targetCarbs;
    
    private Double targetFats;
}
