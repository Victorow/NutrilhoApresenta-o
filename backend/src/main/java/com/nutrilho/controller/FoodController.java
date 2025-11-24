package com.nutrilho.controller;

import com.nutrilho.dto.response.ApiResponse;
import com.nutrilho.model.Food;
import com.nutrilho.service.FoodService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/foods")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@Tag(name = "Alimentos", description = "Base de dados de alimentos")
public class FoodController {

    private final FoodService foodService;

    @PostMapping
    @PreAuthorize("hasAnyRole('NUTRITIONIST', 'ADMIN')")
    @Operation(summary = "Cadastrar alimento", description = "Adicionar novo alimento ao banco de dados")
    public ResponseEntity<ApiResponse<Food>> createFood(@RequestBody Food food) {
        Food response = foodService.createFood(food);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Ver alimento", description = "Obter detalhes de um alimento")
    public ResponseEntity<ApiResponse<Food>> getFoodById(@PathVariable String id) {
        Food response = foodService.getFoodById(id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping
    @Operation(summary = "Listar alimentos", description = "Listar todos os alimentos com paginação")
    public ResponseEntity<ApiResponse<Page<Food>>> getAllFoods(Pageable pageable) {
        Page<Food> response = foodService.getAllFoods(pageable);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/search")
    @Operation(summary = "Buscar alimentos", description = "Buscar alimentos por nome")
    public ResponseEntity<ApiResponse<List<Food>>> searchFoods(@RequestParam String searchTerm) {
        List<Food> response = foodService.searchFoods(searchTerm);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/category/{category}")
    @Operation(summary = "Por categoria", description = "Listar alimentos de uma categoria específica")
    public ResponseEntity<ApiResponse<List<Food>>> getFoodsByCategory(@PathVariable String category) {
        List<Food> response = foodService.getFoodsByCategory(category);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/categories")
    @Operation(summary = "Listar categorias", description = "Obter todas as categorias de alimentos")
    public ResponseEntity<ApiResponse<List<String>>> getAllCategories() {
        List<String> response = foodService.getAllCategories();
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('NUTRITIONIST', 'ADMIN')")
    @Operation(summary = "Atualizar alimento", description = "Editar dados de um alimento")
    public ResponseEntity<ApiResponse<Food>> updateFood(@PathVariable String id, @RequestBody Food updateData) {
        Food response = foodService.updateFood(id, updateData);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Deletar alimento", description = "Remover alimento do banco de dados")
    public ResponseEntity<ApiResponse<String>> deleteFood(@PathVariable String id) {
        foodService.deleteFood(id);
        return ResponseEntity.ok(ApiResponse.success("Alimento deletado com sucesso"));
    }
}
