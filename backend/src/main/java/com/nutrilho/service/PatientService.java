package com.nutrilho.service;

import com.nutrilho.dto.request.PatientRequest;
import com.nutrilho.dto.response.PatientResponse;
import com.nutrilho.exception.BadRequestException;
import com.nutrilho.exception.ResourceNotFoundException;
import com.nutrilho.exception.UnauthorizedException;
import com.nutrilho.model.Nutritionist;
import com.nutrilho.model.Patient;
import com.nutrilho.model.User;
import com.nutrilho.repository.NutritionistRepository;
import com.nutrilho.repository.PatientRepository;
import com.nutrilho.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PatientService {

    private final PatientRepository patientRepository;
    private final UserRepository userRepository;
    private final NutritionistRepository nutritionistRepository;

    public PatientResponse getProfile(String userId) {
        Patient patient = patientRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Paciente não encontrado"));
        return mapToResponse(patient);
    }

    @Transactional
    public PatientResponse updateProfile(String userId, PatientRequest request) {
        Patient patient = patientRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Paciente não encontrado"));

        updatePatientFromRequest(patient, request);
        patient = patientRepository.save(patient);
        
        return mapToResponse(patient);
    }

    @Transactional
    public PatientResponse createPatient(String nutritionistUserId, PatientRequest request) {
        // Verificar se o nutricionista existe
        Nutritionist nutritionist = nutritionistRepository.findByUserId(nutritionistUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        // Verificar se email já existe
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email já cadastrado");
        }

        // Criar usuário
        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password("temp123") // Senha temporária
                .role(User.Role.PATIENT)
                .status(User.AccountStatus.APPROVED)
                .emailVerified(true)
                .build();
        user = userRepository.save(user);

        // Criar paciente
        Patient patient = Patient.builder()
                .user(user)
                .nutritionist(nutritionist)
                .age(request.getAge())
                .gender(request.getGender())
                .currentWeight(request.getCurrentWeight())
                .targetWeight(request.getTargetWeight())
                .height(request.getHeight())
                .goal(request.getGoal())
                .observations(request.getObservations())
                .medicalConditions(request.getMedicalConditions())
                .allergies(request.getAllergies())
                .activityLevel(request.getActivityLevel())
                .progressPercentage(0)
                .build();
        
        patient = patientRepository.save(patient);
        
        return mapToResponse(patient);
    }

    public List<PatientResponse> getPatientsByNutritionist(String nutritionistUserId) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(nutritionistUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        List<Patient> patients = patientRepository.findByNutritionistId(nutritionist.getId());
        return patients.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public Page<PatientResponse> searchPatients(String nutritionistUserId, String searchTerm, Pageable pageable) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(nutritionistUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        // Busca simples - você pode melhorar depois com search mais avançado
        Page<Patient> patients = patientRepository.findAll(pageable);
        
        return patients.map(this::mapToResponse);
    }

    @Transactional
    public void deletePatient(String nutritionistUserId, String patientId) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(nutritionistUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new ResourceNotFoundException("Paciente não encontrado"));

        if (!patient.getNutritionist().getId().equals(nutritionist.getId())) {
            throw new UnauthorizedException("Você não tem permissão para deletar este paciente");
        }

        patientRepository.delete(patient);
    }

    @Transactional
    public PatientResponse assignNutritionist(String patientUserId, String nutritionistId) {
        Patient patient = patientRepository.findByUserId(patientUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Paciente não encontrado"));

        Nutritionist nutritionist = nutritionistRepository.findById(UUID.fromString(nutritionistId))
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        if (!nutritionist.getAcceptsNewPatients()) {
            throw new BadRequestException("Este nutricionista não está aceitando novos pacientes");
        }

        patient.setNutritionist(nutritionist);
        patient = patientRepository.save(patient);

        return mapToResponse(patient);
    }

    public Long countPatientsByNutritionist(String nutritionistUserId) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(nutritionistUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        return patientRepository.countByNutritionistId(nutritionist.getId());
    }

    private void updatePatientFromRequest(Patient patient, PatientRequest request) {
        if (request.getAge() != null) patient.setAge(request.getAge());
        if (request.getGender() != null) patient.setGender(request.getGender());
        if (request.getCurrentWeight() != null) patient.setCurrentWeight(request.getCurrentWeight());
        if (request.getTargetWeight() != null) patient.setTargetWeight(request.getTargetWeight());
        if (request.getHeight() != null) patient.setHeight(request.getHeight());
        if (request.getGoal() != null) patient.setGoal(request.getGoal());
        if (request.getObservations() != null) patient.setObservations(request.getObservations());
        if (request.getMedicalConditions() != null) patient.setMedicalConditions(request.getMedicalConditions());
        if (request.getAllergies() != null) patient.setAllergies(request.getAllergies());
        if (request.getActivityLevel() != null) patient.setActivityLevel(request.getActivityLevel());
    }

    private PatientResponse mapToResponse(Patient patient) {
        return PatientResponse.builder()
                .id(patient.getId())
                .userId(patient.getUser().getId())
                .name(patient.getUser().getName())
                .email(patient.getUser().getEmail())
                .nutritionistId(patient.getNutritionist() != null ? patient.getNutritionist().getId().toString() : null)
                .nutritionistName(patient.getNutritionist() != null ? patient.getNutritionist().getUser().getName() : null)
                .age(patient.getAge())
                .gender(patient.getGender())
                .currentWeight(patient.getCurrentWeight())
                .targetWeight(patient.getTargetWeight())
                .height(patient.getHeight())
                .goal(patient.getGoal())
                .observations(patient.getObservations())
                .medicalConditions(patient.getMedicalConditions())
                .allergies(patient.getAllergies())
                .activityLevel(patient.getActivityLevel())
                .progressPercentage(patient.getProgressPercentage())
                .createdAt(patient.getCreatedAt())
                .updatedAt(patient.getUpdatedAt())
                .build();
    }
}
