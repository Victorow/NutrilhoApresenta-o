package com.nutrilho.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class PatientRequest {
    
    private String name;
    
    private String email;
    
    private Integer age;
    
    private String gender;
    
    private LocalDate dateOfBirth;
    
    @NotNull(message = "Peso atual é obrigatório")
    private Double currentWeight;
    
    private Double targetWeight;
    
    private Double height;
    
    private String goal;
    
    private String observations;
    
    private String medicalConditions;
    
    private String allergies;
    
    private String activityLevel;
    
    private LocalDate nextConsultation;
}
