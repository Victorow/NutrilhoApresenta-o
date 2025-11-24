package com.nutrilho.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class VideoRequest {
    
    @NotBlank(message = "Título é obrigatório")
    private String title;
    
    @NotBlank(message = "URL é obrigatória")
    private String url;
    
    private String duration;
    
    private String category;
    
    private String instructor;
    
    private String description;
    
    private String thumbnailUrl;
    
    private String tags;
}
