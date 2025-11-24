package com.nutrilho.controller;

import com.nutrilho.dto.request.PatientRequest;
import com.nutrilho.dto.response.ApiResponse;
import com.nutrilho.dto.response.PatientResponse;
import com.nutrilho.service.PatientService;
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
@RequestMapping("/api/patients")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@Tag(name = "Pacientes", description = "Gerenciamento de pacientes")
public class PatientController {

    private final PatientService patientService;

    @GetMapping("/profile")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Ver meu perfil", description = "Obter perfil do paciente logado")
    public ResponseEntity<ApiResponse<PatientResponse>> getProfile(@AuthenticationPrincipal UserDetails userDetails) {
        PatientResponse response = patientService.getProfile(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PutMapping("/profile")
    @PreAuthorize("hasRole('PATIENT')")
    @Operation(summary = "Atualizar meu perfil", description = "Atualizar dados do paciente logado")
    public ResponseEntity<ApiResponse<PatientResponse>> updateProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody PatientRequest request) {
        PatientResponse response = patientService.updateProfile(userDetails.getUsername(), request);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PostMapping
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Cadastrar novo paciente", description = "Nutricionista cadastra um novo paciente")
    public ResponseEntity<ApiResponse<PatientResponse>> createPatient(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody PatientRequest request) {
        PatientResponse response = patientService.createPatient(userDetails.getUsername(), request);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Listar meus pacientes", description = "Nutricionista lista todos seus pacientes")
    public ResponseEntity<ApiResponse<List<PatientResponse>>> getMyPatients(
            @AuthenticationPrincipal UserDetails userDetails) {
        List<PatientResponse> response = patientService.getPatientsByNutritionist(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/search")
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Buscar pacientes", description = "Buscar pacientes do nutricionista por nome ou email")
    public ResponseEntity<ApiResponse<Page<PatientResponse>>> searchPatients(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam String searchTerm,
            Pageable pageable) {
        Page<PatientResponse> response = patientService.searchPatients(userDetails.getUsername(), searchTerm, pageable);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @DeleteMapping("/{patientId}")
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Deletar paciente", description = "Remover paciente do sistema")
    public ResponseEntity<ApiResponse<String>> deletePatient(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable String patientId) {
        patientService.deletePatient(userDetails.getUsername(), patientId);
        return ResponseEntity.ok(ApiResponse.success("Paciente deletado com sucesso"));
    }

    @GetMapping("/count")
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Contar pacientes", description = "Obter total de pacientes do nutricionista")
    public ResponseEntity<ApiResponse<Long>> countPatients(@AuthenticationPrincipal UserDetails userDetails) {
        Long count = patientService.countPatientsByNutritionist(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(count));
    }
}
