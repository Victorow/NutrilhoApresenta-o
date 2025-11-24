package com.nutrilho.controller;

import com.nutrilho.dto.request.RecipeRequest;
import com.nutrilho.dto.response.ApiResponse;
import com.nutrilho.model.Recipe;
import com.nutrilho.service.RecipeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recipes")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@Tag(name = "Receitas", description = "Receitas saudáveis")
public class RecipeController {

    private final RecipeService recipeService;

    @PostMapping
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Criar receita", description = "Nutricionista publica nova receita")
    public ResponseEntity<ApiResponse<Recipe>> createRecipe(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody RecipeRequest request) {
        Recipe response = recipeService.createRecipe(userDetails.getUsername(), request);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Ver receita", description = "Obter detalhes de uma receita")
    public ResponseEntity<ApiResponse<Recipe>> getRecipeById(@PathVariable String id) {
        Recipe response = recipeService.getRecipeById(id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping
    @Operation(summary = "Listar receitas", description = "Listar todas as receitas com paginação")
    public ResponseEntity<ApiResponse<Page<Recipe>>> getAllRecipes(Pageable pageable) {
        Page<Recipe> response = recipeService.getAllRecipes(pageable);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/search")
    @Operation(summary = "Buscar receitas", description = "Buscar receitas por título ou descrição")
    public ResponseEntity<ApiResponse<List<Recipe>>> searchRecipes(@RequestParam String searchTerm) {
        List<Recipe> response = recipeService.searchRecipes(searchTerm);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/category/{category}")
    @Operation(summary = "Por categoria", description = "Listar receitas de uma categoria")
    public ResponseEntity<ApiResponse<List<Recipe>>> getRecipesByCategory(@PathVariable String category) {
        List<Recipe> response = recipeService.getRecipesByCategory(category);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/top")
    @Operation(summary = "Receitas populares", description = "Obter receitas mais curtidas")
    public ResponseEntity<ApiResponse<List<Recipe>>> getTopRecipes() {
        List<Recipe> response = recipeService.getTopRecipes(10);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/nutritionist/my-recipes")
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Minhas receitas", description = "Listar receitas do nutricionista logado")
    public ResponseEntity<ApiResponse<List<Recipe>>> getMyRecipes(
            @AuthenticationPrincipal UserDetails userDetails) {
        List<Recipe> response = recipeService.getRecipesByNutritionist(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Atualizar receita", description = "Editar receita existente")
    public ResponseEntity<ApiResponse<Recipe>> updateRecipe(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable String id,
            @Valid @RequestBody RecipeRequest request) {
        Recipe response = recipeService.updateRecipe(userDetails.getUsername(), id, request);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Deletar receita", description = "Remover receita")
    public ResponseEntity<ApiResponse<String>> deleteRecipe(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable String id) {
        recipeService.deleteRecipe(userDetails.getUsername(), id);
        return ResponseEntity.ok(ApiResponse.success("Receita deletada com sucesso"));
    }

    @PostMapping("/{id}/like")
    @Operation(summary = "Curtir receita", description = "Incrementar contador de likes da receita")
    public ResponseEntity<ApiResponse<Recipe>> likeRecipe(@PathVariable String id) {
        Recipe response = recipeService.likeRecipe(id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }
}
