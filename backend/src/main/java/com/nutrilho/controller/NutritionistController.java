package com.nutrilho.controller;

import com.nutrilho.dto.response.ApiResponse;
import com.nutrilho.model.Nutritionist;
import com.nutrilho.service.NutritionistService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/nutritionists")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@Tag(name = "Nutricionistas", description = "Gerenciamento de nutricionistas")
public class NutritionistController {

    private final NutritionistService nutritionistService;

    @GetMapping("/profile")
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Ver meu perfil", description = "Obter perfil do nutricionista logado")
    public ResponseEntity<ApiResponse<Nutritionist>> getProfile(@AuthenticationPrincipal UserDetails userDetails) {
        Nutritionist response = nutritionistService.getProfile(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PutMapping("/profile")
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Atualizar perfil", description = "Atualizar dados do nutricionista")
    public ResponseEntity<ApiResponse<Nutritionist>> updateProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody Nutritionist updateData) {
        Nutritionist response = nutritionistService.updateProfile(userDetails.getUsername(), updateData);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/dashboard/stats")
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Estatísticas do dashboard", description = "Obter estatísticas do nutricionista")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getDashboardStats(
            @AuthenticationPrincipal UserDetails userDetails) {
        Map<String, Object> stats = nutritionistService.getDashboardStats(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(stats));
    }

    @PostMapping("/toggle-accepting-patients")
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Aceitar/Pausar novos pacientes", description = "Alternar disponibilidade para novos pacientes")
    public ResponseEntity<ApiResponse<String>> toggleAcceptingPatients(
            @AuthenticationPrincipal UserDetails userDetails) {
        nutritionistService.toggleAcceptingPatients(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success("Status atualizado"));
    }

    @GetMapping("/crn/{crn}")
    @Operation(summary = "Buscar por CRN", description = "Encontrar nutricionista pelo número do CRN")
    public ResponseEntity<ApiResponse<Nutritionist>> findByCrn(@PathVariable String crn) {
        Nutritionist nutritionist = nutritionistService.findByCrn(crn);
        return ResponseEntity.ok(ApiResponse.success(nutritionist));
    }
}
