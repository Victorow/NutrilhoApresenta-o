package com.nutrilho.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PatientResponse {
    
    private String id;
    
    private String userId;
    
    private String name;
    
    private String email;
    
    private String phone;
    
    private String avatar;
    
    private Integer age;
    
    private String gender;
    
    private LocalDate dateOfBirth;
    
    private Double currentWeight;
    
    private Double targetWeight;
    
    private Double height;
    
    private String goal;
    
    private String observations;
    
    private String medicalConditions;
    
    private String allergies;
    
    private String activityLevel;
    
    private LocalDate lastConsultation;
    
    private LocalDate nextConsultation;
    
    private Integer progressPercentage;
    
    private String nutritionistId;
    
    private String nutritionistName;
    
    private java.time.LocalDateTime createdAt;
    
    private java.time.LocalDateTime updatedAt;
}
