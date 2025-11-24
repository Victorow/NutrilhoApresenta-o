package com.nutrilho.service;

import com.nutrilho.dto.request.LoginRequest;
import com.nutrilho.dto.request.RegisterRequest;
import com.nutrilho.dto.response.AuthResponse;
import com.nutrilho.exception.BadRequestException;
import com.nutrilho.exception.UnauthorizedException;
import com.nutrilho.model.Nutritionist;
import com.nutrilho.model.Patient;
import com.nutrilho.model.User;
import com.nutrilho.repository.NutritionistRepository;
import com.nutrilho.repository.PatientRepository;
import com.nutrilho.repository.UserRepository;
import com.nutrilho.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PatientRepository patientRepository;
    private final NutritionistRepository nutritionistRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;
    private final AuthenticationManager authenticationManager;

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email já cadastrado");
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole())
                .status(User.AccountStatus.PENDING)
                .emailVerified(false)
                .verificationToken(UUID.randomUUID().toString())
                .build();

        user = userRepository.save(user);

        // Criar perfil específico baseado na role
        if (request.getRole() == User.Role.PATIENT) {
            Patient patient = Patient.builder()
                    .user(user)
                    .progressPercentage(0)
                    .build();
            patientRepository.save(patient);
        } else if (request.getRole() == User.Role.NUTRITIONIST) {
            if (request.getCrn() == null || request.getCrn().isEmpty()) {
                throw new BadRequestException("CRN é obrigatório para nutricionistas");
            }
            
            Nutritionist nutritionist = Nutritionist.builder()
                    .user(user)
                    .crn(request.getCrn())
                    .specialty(request.getSpecialty())
                    .acceptsNewPatients(true)
                    .build();
            nutritionistRepository.save(nutritionist);
        }

        return AuthResponse.builder()
                .message("Usuário registrado com sucesso. Verifique seu email.")
                .userId(user.getId())
                .build();
    }

    public AuthResponse login(LoginRequest request) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getEmail(),
                            request.getPassword()
                    )
            );

            String token = tokenProvider.generateToken(authentication);
            User user = userRepository.findByEmail(request.getEmail())
                    .orElseThrow(() -> new BadRequestException("Usuário não encontrado"));

            if (!user.getEmailVerified() && user.getRole() != User.Role.ADMIN) {
                throw new UnauthorizedException("Email não verificado. Verifique sua caixa de entrada.");
            }

            if (user.getStatus() == User.AccountStatus.REJECTED) {
                throw new UnauthorizedException("Sua conta foi rejeitada. Entre em contato com o suporte.");
            }

            if (user.getStatus() == User.AccountStatus.INACTIVE) {
                throw new UnauthorizedException("Sua conta está inativa.");
            }

            // Atualizar último login
            user.setLastLogin(LocalDateTime.now());
            userRepository.save(user);

            return AuthResponse.builder()
                    .token(token)
                    .userId(user.getId())
                    .name(user.getName())
                    .email(user.getEmail())
                    .role(user.getRole().name())
                    .status(user.getStatus().name())
                    .emailVerified(user.getEmailVerified())
                    .build();
        } catch (Exception e) {
            throw new UnauthorizedException("Email ou senha inválidos");
        }
    }

    @Transactional
    public AuthResponse verifyEmail(String token) {
        User user = userRepository.findByVerificationToken(token)
                .orElseThrow(() -> new BadRequestException("Token de verificação inválido"));

        user.setEmailVerified(true);
        user.setVerificationToken(null);
        user.setStatus(User.AccountStatus.APPROVED);
        userRepository.save(user);

        return AuthResponse.builder()
                .message("Email verificado com sucesso!")
                .build();
    }

    @Transactional
    public AuthResponse forgotPassword(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new BadRequestException("Email não encontrado"));

        String resetToken = UUID.randomUUID().toString();
        user.setPasswordResetToken(resetToken);
        user.setPasswordResetExpires(LocalDateTime.now().plusHours(1));
        userRepository.save(user);

        // TODO: Enviar email com o token
        // emailService.sendPasswordResetEmail(user.getEmail(), resetToken);

        return AuthResponse.builder()
                .message("Email de recuperação enviado")
                .build();
    }

    @Transactional
    public AuthResponse resetPassword(String token, String newPassword) {
        User user = userRepository.findByPasswordResetToken(token)
                .orElseThrow(() -> new BadRequestException("Token de recuperação inválido"));

        if (user.getPasswordResetExpires().isBefore(LocalDateTime.now())) {
            throw new BadRequestException("Token expirado");
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        user.setPasswordResetToken(null);
        user.setPasswordResetExpires(null);
        userRepository.save(user);

        return AuthResponse.builder()
                .message("Senha alterada com sucesso")
                .build();
    }
}
