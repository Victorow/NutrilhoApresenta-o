package com.nutrilho.controller;

import com.nutrilho.dto.request.LoginRequest;
import com.nutrilho.dto.request.RegisterRequest;
import com.nutrilho.dto.response.ApiResponse;
import com.nutrilho.dto.response.AuthResponse;
import com.nutrilho.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Tag(name = "Autenticação", description = "Endpoints de autenticação e gerenciamento de conta")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    @Operation(summary = "Registrar novo usuário", description = "Cria uma nova conta de usuário (paciente ou nutricionista)")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody RegisterRequest request) {
        AuthResponse response = authService.register(request);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PostMapping("/login")
    @Operation(summary = "Fazer login", description = "Autenticar usuário e retornar token JWT")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/verify-email")
    @Operation(summary = "Verificar email", description = "Confirmar email do usuário através do token")
    public ResponseEntity<ApiResponse<AuthResponse>> verifyEmail(@RequestParam String token) {
        AuthResponse response = authService.verifyEmail(token);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PostMapping("/forgot-password")
    @Operation(summary = "Esqueci minha senha", description = "Solicitar recuperação de senha")
    public ResponseEntity<ApiResponse<AuthResponse>> forgotPassword(@RequestParam String email) {
        AuthResponse response = authService.forgotPassword(email);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PostMapping("/reset-password")
    @Operation(summary = "Resetar senha", description = "Alterar senha através do token de recuperação")
    public ResponseEntity<ApiResponse<AuthResponse>> resetPassword(
            @RequestParam String token,
            @RequestParam String newPassword) {
        AuthResponse response = authService.resetPassword(token, newPassword);
        return ResponseEntity.ok(ApiResponse.success(response));
    }
}
