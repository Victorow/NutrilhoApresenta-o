package com.nutrilho.model;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Entity
@Table(name = "foods")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@EntityListeners(AuditingEntityListener.class)
public class Food {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false)
    private String name;

    private String category;

    private Double calories;

    private Double protein;

    private Double carbs;

    private Double fats;

    private Double fiber;

    private Double sodium;

    @Column(name = "serving_size")
    private Double servingSize;

    private String unit;

    @Column(columnDefinition = "TEXT")
    private String vitamins;

    @Column(columnDefinition = "TEXT")
    private String minerals;

    @Column(columnDefinition = "TEXT")
    private String description;

    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
}
