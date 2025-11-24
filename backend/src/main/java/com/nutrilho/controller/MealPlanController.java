package com.nutrilho.controller;

import com.nutrilho.dto.request.MealPlanRequest;
import com.nutrilho.dto.response.ApiResponse;
import com.nutrilho.model.MealPlan;
import com.nutrilho.service.MealPlanService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/meal-plans")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@Tag(name = "Planos Alimentares", description = "Gerenciamento de planos alimentares")
public class MealPlanController {

    private final MealPlanService mealPlanService;

    @PostMapping
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Criar plano alimentar", description = "Nutricionista cria novo plano para paciente")
    public ResponseEntity<ApiResponse<MealPlan>> createMealPlan(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody MealPlanRequest request) {
        MealPlan response = mealPlanService.createMealPlan(userDetails.getUsername(), request);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Ver plano alimentar", description = "Obter detalhes de um plano específico")
    public ResponseEntity<ApiResponse<MealPlan>> getMealPlanById(@PathVariable String id) {
        MealPlan response = mealPlanService.getMealPlanById(id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/patient/{patientId}")
    @Operation(summary = "Planos do paciente", description = "Listar todos os planos de um paciente")
    public ResponseEntity<ApiResponse<List<MealPlan>>> getMealPlansByPatient(@PathVariable String patientId) {
        List<MealPlan> response = mealPlanService.getMealPlansByPatient(patientId);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/patient/{patientId}/active")
    @Operation(summary = "Planos ativos", description = "Listar planos ativos de um paciente")
    public ResponseEntity<ApiResponse<List<MealPlan>>> getActiveMealPlans(@PathVariable String patientId) {
        List<MealPlan> response = mealPlanService.getActiveMealPlans(patientId);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/nutritionist/my-plans")
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Meus planos criados", description = "Listar todos os planos do nutricionista")
    public ResponseEntity<ApiResponse<List<MealPlan>>> getMyMealPlans(
            @AuthenticationPrincipal UserDetails userDetails) {
        List<MealPlan> response = mealPlanService.getMealPlansByNutritionist(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Atualizar plano", description = "Editar dados de um plano alimentar")
    public ResponseEntity<ApiResponse<MealPlan>> updateMealPlan(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable String id,
            @Valid @RequestBody MealPlanRequest request) {
        MealPlan response = mealPlanService.updateMealPlan(userDetails.getUsername(), id, request);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Deletar plano", description = "Remover plano alimentar")
    public ResponseEntity<ApiResponse<String>> deleteMealPlan(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable String id) {
        mealPlanService.deleteMealPlan(userDetails.getUsername(), id);
        return ResponseEntity.ok(ApiResponse.success("Plano deletado com sucesso"));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Alterar status", description = "Mudar status do plano (ACTIVE, COMPLETED, CANCELLED)")
    public ResponseEntity<ApiResponse<MealPlan>> updateStatus(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable String id,
            @RequestParam MealPlan.Status status) {
        MealPlan response = mealPlanService.updateStatus(userDetails.getUsername(), id, status);
        return ResponseEntity.ok(ApiResponse.success(response));
    }
}
