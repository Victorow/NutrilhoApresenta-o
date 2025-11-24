package com.nutrilho.service;

import com.nutrilho.dto.request.RecipeRequest;
import com.nutrilho.exception.ResourceNotFoundException;
import com.nutrilho.model.Nutritionist;
import com.nutrilho.model.Recipe;
import com.nutrilho.repository.NutritionistRepository;
import com.nutrilho.repository.RecipeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RecipeService {

    private final RecipeRepository recipeRepository;
    private final NutritionistRepository nutritionistRepository;

    @Transactional
    public Recipe createRecipe(String nutritionistUserId, RecipeRequest request) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(nutritionistUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        Recipe recipe = Recipe.builder()
                .nutritionist(nutritionist)
                .title(request.getTitle())
                .description(request.getDescription())
                .ingredients(request.getIngredients())
                .instructions(request.getInstructions())
                .prepTime(request.getPrepTime())
                .servings(request.getServings())
                .difficulty(request.getDifficulty())
                .category(request.getCategory())
                .calories(request.getCalories())
                .protein(request.getProtein())
                .carbs(request.getCarbs())
                .fats(request.getFats())
                .imageUrl(request.getImageUrl())
                .tags(request.getTags())
                .likes(0)
                .build();

        return recipeRepository.save(recipe);
    }

    public Recipe getRecipeById(String id) {
        return recipeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Receita não encontrada"));
    }

    public List<Recipe> searchRecipes(String searchTerm) {
        return recipeRepository.searchRecipes(searchTerm);
    }

    public List<Recipe> getRecipesByCategory(String category) {
        return recipeRepository.findByCategory(category);
    }

    public List<Recipe> getTopRecipes(int limit) {
        return recipeRepository.findTopRecipes();
    }

    public List<Recipe> getRecipesByNutritionist(String nutritionistUserId) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(nutritionistUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));
        
        return recipeRepository.findByNutritionistId(nutritionist.getId());
    }

    @Transactional
    public Recipe updateRecipe(String nutritionistUserId, String recipeId, RecipeRequest request) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(nutritionistUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        Recipe recipe = recipeRepository.findById(recipeId)
                .orElseThrow(() -> new ResourceNotFoundException("Receita não encontrada"));

        if (!recipe.getNutritionist().getId().equals(nutritionist.getId())) {
            throw new ResourceNotFoundException("Você não tem permissão para editar esta receita");
        }

        if (request.getTitle() != null) recipe.setTitle(request.getTitle());
        if (request.getDescription() != null) recipe.setDescription(request.getDescription());
        if (request.getIngredients() != null) recipe.setIngredients(request.getIngredients());
        if (request.getInstructions() != null) recipe.setInstructions(request.getInstructions());
        if (request.getPrepTime() != null) recipe.setPrepTime(request.getPrepTime());
        if (request.getServings() != null) recipe.setServings(request.getServings());
        if (request.getDifficulty() != null) recipe.setDifficulty(request.getDifficulty());
        if (request.getCategory() != null) recipe.setCategory(request.getCategory());
        if (request.getCalories() != null) recipe.setCalories(request.getCalories());
        if (request.getProtein() != null) recipe.setProtein(request.getProtein());
        if (request.getCarbs() != null) recipe.setCarbs(request.getCarbs());
        if (request.getFats() != null) recipe.setFats(request.getFats());
        if (request.getImageUrl() != null) recipe.setImageUrl(request.getImageUrl());
        if (request.getTags() != null) recipe.setTags(request.getTags());

        return recipeRepository.save(recipe);
    }

    @Transactional
    public void deleteRecipe(String nutritionistUserId, String recipeId) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(nutritionistUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        Recipe recipe = recipeRepository.findById(recipeId)
                .orElseThrow(() -> new ResourceNotFoundException("Receita não encontrada"));

        if (!recipe.getNutritionist().getId().equals(nutritionist.getId())) {
            throw new ResourceNotFoundException("Você não tem permissão para deletar esta receita");
        }

        recipeRepository.delete(recipe);
    }

    @Transactional
    public Recipe likeRecipe(String recipeId) {
        Recipe recipe = recipeRepository.findById(recipeId)
                .orElseThrow(() -> new ResourceNotFoundException("Receita não encontrada"));

        recipe.setLikes(recipe.getLikes() + 1);
        return recipeRepository.save(recipe);
    }

    public Page<Recipe> getAllRecipes(Pageable pageable) {
        return recipeRepository.findAll(pageable);
    }
}
