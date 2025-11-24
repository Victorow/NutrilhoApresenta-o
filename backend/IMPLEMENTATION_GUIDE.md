# Guia Completo de Implementação do Backend Nutrilho

## 🎯 Visão Geral

Este guia fornece instruções detalhadas para implementar o backend completo do Nutrilho em Java com Spring Boot e Supabase.

## 📦 Estrutura de Pastas Completa

```
backend/
├── src/main/java/com/nutrilho/
│   ├── NutrilhoApplication.java
│   ├── config/
│   │   ├── SecurityConfig.java
│   │   ├── CorsConfig.java
│   │   └── SwaggerConfig.java
│   ├── controller/
│   │   ├── AuthController.java
│   │   ├── PatientController.java
│   │   ├── NutritionistController.java
│   │   ├── MealPlanController.java
│   │   ├── FoodController.java
│   │   ├── RecipeController.java
│   │   ├── VideoController.java
│   │   ├── MessageController.java
│   │   └── NotificationController.java
│   ├── dto/
│   │   ├── request/
│   │   │   ├── LoginRequest.java
│   │   │   ├── RegisterRequest.java
│   │   │   ├── PatientRequest.java
│   │   │   ├── MealPlanRequest.java
│   │   │   ├── RecipeRequest.java
│   │   │   └── VideoRequest.java
│   │   └── response/
│   │       ├── AuthResponse.java
│   │       ├── PatientResponse.java
│   │       ├── MealPlanResponse.java
│   │       └── ApiResponse.java
│   ├── exception/
│   │   ├── GlobalExceptionHandler.java
│   │   ├── ResourceNotFoundException.java
│   │   ├── UnauthorizedException.java
│   │   └── BadRequestException.java
│   ├── model/
│   │   ├── User.java
│   │   ├── Patient.java
│   │   ├── Nutritionist.java
│   │   ├── MealPlan.java
│   │   ├── Meal.java
│   │   ├── Food.java
│   │   ├── MealFood.java
│   │   ├── Recipe.java
│   │   ├── Video.java
│   │   ├── ProgressRecord.java
│   │   ├── Consultation.java
│   │   ├── Exam.java
│   │   ├── Message.java
│   │   └── Notification.java
│   ├── repository/
│   │   ├── UserRepository.java
│   │   ├── PatientRepository.java
│   │   ├── NutritionistRepository.java
│   │   ├── MealPlanRepository.java
│   │   ├── FoodRepository.java
│   │   ├── RecipeRepository.java
│   │   ├── VideoRepository.java
│   │   ├── ProgressRecordRepository.java
│   │   └── NotificationRepository.java
│   ├── security/
│   │   ├── JwtTokenProvider.java
│   │   ├── JwtAuthenticationFilter.java
│   │   └── UserDetailsServiceImpl.java
│   └── service/
│       ├── AuthService.java
│       ├── PatientService.java
│       ├── NutritionistService.java
│       ├── MealPlanService.java
│       ├── FoodService.java
│       ├── RecipeService.java
│       ├── VideoService.java
│       └── NotificationService.java
└── src/main/resources/
    └── application.properties
```

## 🚀 Passo a Passo de Implementação

### 1. Configurar Supabase

1. Acesse https://supabase.com e crie um novo projeto
2. Vá em Settings > Database e copie as credenciais
3. No SQL Editor, execute o script `database-schema.sql`
4. Verifique se todas as tabelas foram criadas

### 2. Configurar Spring Boot

```properties
# application.properties
spring.application.name=nutrilho-backend
server.port=8080

# Database
spring.datasource.url=jdbc:postgresql://db.YOUR_PROJECT.supabase.co:5432/postgres
spring.datasource.username=postgres
spring.datasource.password=YOUR_PASSWORD
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

# JWT
jwt.secret=nutrilho-super-secret-key-256-bits-minimum-change-in-production
jwt.expiration=86400000

# CORS
cors.allowed.origins=http://localhost:5173,http://localhost:5174
```

### 3. Implementar Segurança JWT

#### JwtTokenProvider.java
```java
package com.nutrilho.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Date;

@Component
public class JwtTokenProvider {

    @Value("${jwt.secret}")
    private String jwtSecret;

    @Value("${jwt.expiration}")
    private Long jwtExpiration;

    private SecretKey getSigningKey() {
        return Keys.hmacShaKeyFor(jwtSecret.getBytes());
    }

    public String generateToken(Authentication authentication) {
        String email = authentication.getName();
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + jwtExpiration);

        return Jwts.builder()
                .setSubject(email)
                .setIssuedAt(now)
                .setExpiration(expiryDate)
                .signWith(getSigningKey())
                .compact();
    }

    public String getEmailFromToken(String token) {
        Claims claims = Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody();

        return claims.getSubject();
    }

    public boolean validateToken(String token) {
        try {
            Jwts.parserBuilder()
                    .setSigningKey(getSigningKey())
                    .build()
                    .parseClaimsJws(token);
            return true;
        } catch (JwtException | IllegalArgumentException e) {
            return false;
        }
    }
}
```

#### SecurityConfig.java
```java
package com.nutrilho.config;

import com.nutrilho.security.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf().disable()
            .cors()
            .and()
            .sessionManagement()
            .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            .and()
            .authorizeHttpRequests()
            .requestMatchers("/api/auth/**", "/swagger-ui/**", "/api-docs/**").permitAll()
            .requestMatchers("/api/nutritionists/**").hasRole("NUTRITIONIST")
            .requestMatchers("/api/patients/**").hasAnyRole("PATIENT", "NUTRITIONIST")
            .anyRequest().authenticated()
            .and()
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }
}
```

### 4. Implementar Controllers Principais

#### AuthController.java
```java
package com.nutrilho.controller;

import com.nutrilho.dto.request.LoginRequest;
import com.nutrilho.dto.request.RegisterRequest;
import com.nutrilho.dto.response.AuthResponse;
import com.nutrilho.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<String> forgotPassword(@RequestParam String email) {
        authService.forgotPassword(email);
        return ResponseEntity.ok("Email de recuperação enviado");
    }

    @GetMapping("/verify-email")
    public ResponseEntity<String> verifyEmail(@RequestParam String token) {
        authService.verifyEmail(token);
        return ResponseEntity.ok("Email verificado com sucesso");
    }
}
```

#### PatientController.java
```java
package com.nutrilho.controller;

import com.nutrilho.dto.request.PatientRequest;
import com.nutrilho.dto.response.PatientResponse;
import com.nutrilho.service.PatientService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/patients")
@RequiredArgsConstructor
public class PatientController {

    private final PatientService patientService;

    @GetMapping("/profile")
    public ResponseEntity<PatientResponse> getProfile(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(patientService.getProfile(userDetails.getUsername()));
    }

    @PutMapping("/profile")
    public ResponseEntity<PatientResponse> updateProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody PatientRequest request) {
        return ResponseEntity.ok(patientService.updateProfile(userDetails.getUsername(), request));
    }

    @GetMapping("/meal-plans")
    public ResponseEntity<List<?>> getMealPlans(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(patientService.getMealPlans(userDetails.getUsername()));
    }

    @PostMapping("/progress")
    public ResponseEntity<?> addProgress(@AuthenticationPrincipal UserDetails userDetails, @RequestBody Object request) {
        return ResponseEntity.ok(patientService.addProgress(userDetails.getUsername(), request));
    }
}
```

### 5. Implementar Services

#### AuthService.java
```java
package com.nutrilho.service;

import com.nutrilho.dto.request.LoginRequest;
import com.nutrilho.dto.request.RegisterRequest;
import com.nutrilho.dto.response.AuthResponse;
import com.nutrilho.exception.BadRequestException;
import com.nutrilho.model.User;
import com.nutrilho.repository.UserRepository;
import com.nutrilho.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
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
                .verificationToken(UUID.randomUUID().toString())
                .build();

        userRepository.save(user);

        // TODO: Enviar email de verificação

        return AuthResponse.builder()
                .message("Usuário registrado com sucesso. Verifique seu email.")
                .build();
    }

    public AuthResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        String token = tokenProvider.generateToken(authentication);
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadRequestException("Usuário não encontrado"));

        return AuthResponse.builder()
                .token(token)
                .userId(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .build();
    }

    public void forgotPassword(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new BadRequestException("Email não encontrado"));

        String resetToken = UUID.randomUUID().toString();
        user.setResetPasswordToken(resetToken);
        userRepository.save(user);

        // TODO: Enviar email com token de reset
    }

    public void verifyEmail(String token) {
        User user = userRepository.findByVerificationToken(token)
                .orElseThrow(() -> new BadRequestException("Token inválido"));

        user.setEmailVerified(true);
        user.setVerificationToken(null);
        userRepository.save(user);
    }
}
```

## 📋 Checklist de Implementação

- [x] Estrutura do projeto Maven
- [x] Configuração do application.properties
- [x] Schema do banco de dados
- [x] Entidades JPA
- [ ] Repositories
- [ ] DTOs (Request/Response)
- [ ] Services
- [ ] Controllers
- [ ] Segurança JWT
- [ ] Exception Handling
- [ ] Testes
- [ ] Documentação Swagger

## 🔧 Comandos Úteis

```bash
# Compilar projeto
mvn clean install

# Rodar aplicação
mvn spring-boot:run

# Rodar testes
mvn test

# Gerar JAR
mvn clean package

# Verificar dependências
mvn dependency:tree
```

## 📚 Próximos Passos

1. Implementar todos os Repositories estendendo JpaRepository
2. Criar todos os DTOs com validações
3. Implementar Services restantes
4. Criar Controllers para todas as funcionalidades
5. Adicionar testes unitários e de integração
6. Configurar Swagger/OpenAPI
7. Implementar envio de emails
8. Adicionar logging com SLF4J
9. Configurar profiles (dev, prod)
10. Deploy (Railway, Heroku, AWS)

## 🐛 Troubleshooting

### Erro de conexão com Supabase
- Verifique as credenciais no application.properties
- Confirme que o IP está na lista branca do Supabase
- Teste a conexão com um cliente PostgreSQL

### Erro de JWT
- Verifique se o secret tem pelo menos 256 bits
- Confirme que o token está sendo enviado no header correto
- Verifique a expiração do token

### Erro de CORS
- Configure corretamente o CorsConfig
- Adicione as origens permitidas
- Verifique os métodos HTTP permitidos

## 📞 Suporte

Para dúvidas, consulte:
- Documentação Spring Boot: https://spring.io/projects/spring-boot
- Documentação Supabase: https://supabase.com/docs
- Stack Overflow: https://stackoverflow.com/questions/tagged/spring-boot

---

**Nota**: Este é um guia resumido. Cada arquivo deve ser implementado completamente seguindo os padrões do Spring Boot e boas práticas de desenvolvimento.
