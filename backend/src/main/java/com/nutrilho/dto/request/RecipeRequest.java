package com.nutrilho.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class RecipeRequest {
    
    @NotBlank(message = "Título é obrigatório")
    private String title;
    
    private String description;
    
    @NotNull(message = "Tempo de preparo é obrigatório")
    private Integer prepTime;
    
    @NotNull(message = "Número de porções é obrigatório")
    private Integer servings;
    
    private String difficulty;
    
    private String category;
    
    @NotBlank(message = "Ingredientes são obrigatórios")
    private String ingredients;
    
    @NotBlank(message = "Modo de preparo é obrigatório")
    private String instructions;
    
    private Double calories;
    
    private Double protein;
    
    private Double carbs;
    
    private Double fats;
    
    private String imageUrl;
    
    private String tags;
}
