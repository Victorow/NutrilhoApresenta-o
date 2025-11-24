package com.nutrilho.repository;

import com.nutrilho.model.Recipe;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface RecipeRepository extends JpaRepository<Recipe, String> {
    
    List<Recipe> findByNutritionistId(UUID nutritionistId);
    
    List<Recipe> findByCategory(String category);
    
    @Query("SELECT r FROM Recipe r WHERE LOWER(r.title) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "OR LOWER(r.description) LIKE LOWER(CONCAT('%', :search, '%'))")
    List<Recipe> searchRecipes(@Param("search") String search);
    
    @Query("SELECT r FROM Recipe r ORDER BY r.likes DESC")
    List<Recipe> findTopRecipes();
}
