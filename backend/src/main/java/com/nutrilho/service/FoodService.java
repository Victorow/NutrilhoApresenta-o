package com.nutrilho.service;

import com.nutrilho.exception.ResourceNotFoundException;
import com.nutrilho.model.Food;
import com.nutrilho.repository.FoodRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FoodService {

    private final FoodRepository foodRepository;

    @Transactional
    public Food createFood(Food food) {
        return foodRepository.save(food);
    }

    public Food getFoodById(String id) {
        return foodRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Alimento não encontrado"));
    }

    public List<Food> searchFoods(String searchTerm) {
        return foodRepository.searchByName(searchTerm);
    }

    public List<Food> getFoodsByCategory(String category) {
        return foodRepository.findByCategory(category);
    }

    public List<String> getAllCategories() {
        // TODO: Implementar busca de categorias distintas
        return List.of("Proteínas", "Carboidratos", "Vegetais", "Frutas", "Laticínios");
    }

    @Transactional
    public Food updateFood(String id, Food updateData) {
        Food food = foodRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Alimento não encontrado"));

        if (updateData.getName() != null) food.setName(updateData.getName());
        if (updateData.getCategory() != null) food.setCategory(updateData.getCategory());
        if (updateData.getServingSize() != null) food.setServingSize(updateData.getServingSize());
        if (updateData.getName() != null) food.setName(updateData.getName());
        if (updateData.getCategory() != null) food.setCategory(updateData.getCategory());
        if (updateData.getServingSize() != null) food.setServingSize(updateData.getServingSize());
        if (updateData.getCalories() != null) food.setCalories(updateData.getCalories());
        if (updateData.getProtein() != null) food.setProtein(updateData.getProtein());
        if (updateData.getCarbs() != null) food.setCarbs(updateData.getCarbs());
        if (updateData.getFats() != null) food.setFats(updateData.getFats());

        return foodRepository.save(food);
    }

    @Transactional
    public void deleteFood(String id) {
        Food food = foodRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Alimento não encontrado"));
        foodRepository.delete(food);
    }

    public Page<Food> getAllFoods(Pageable pageable) {
        return foodRepository.findAll(pageable);
    }
}
