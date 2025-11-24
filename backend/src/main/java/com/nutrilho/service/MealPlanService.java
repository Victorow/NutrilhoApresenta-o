package com.nutrilho.service;

import com.nutrilho.dto.request.MealPlanRequest;
import com.nutrilho.exception.ResourceNotFoundException;
import com.nutrilho.exception.UnauthorizedException;
import com.nutrilho.model.MealPlan;
import com.nutrilho.model.Nutritionist;
import com.nutrilho.model.Patient;
import com.nutrilho.repository.MealPlanRepository;
import com.nutrilho.repository.NutritionistRepository;
import com.nutrilho.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MealPlanService {

    private final MealPlanRepository mealPlanRepository;
    private final PatientRepository patientRepository;
    private final NutritionistRepository nutritionistRepository;

    @Transactional
    public MealPlan createMealPlan(String nutritionistUserId, MealPlanRequest request) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(nutritionistUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new ResourceNotFoundException("Paciente não encontrado"));

        // Verificar se o paciente pertence ao nutricionista
        if (!patient.getNutritionist().getId().equals(nutritionist.getId())) {
            throw new UnauthorizedException("Você não tem permissão para criar plano para este paciente");
        }

        MealPlan mealPlan = MealPlan.builder()
                .patient(patient)
                .name(request.getName())
                .description(request.getDescription())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .targetCalories(request.getTargetCalories())
                .targetProtein(request.getTargetProtein())
                .targetCarbs(request.getTargetCarbs())
                .targetFats(request.getTargetFats())
                .status(MealPlan.Status.ACTIVE)
                .build();

        return mealPlanRepository.save(mealPlan);
    }

    public MealPlan getMealPlanById(String id) {
        return mealPlanRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Plano alimentar não encontrado"));
    }

    public List<MealPlan> getMealPlansByPatient(String patientId) {
        return mealPlanRepository.findByPatientId(patientId);
    }

    public List<MealPlan> getActiveMealPlans(String patientId) {
        return mealPlanRepository.findByPatientIdAndStatus(patientId, MealPlan.Status.ACTIVE);
    }

    public List<MealPlan> getMealPlansByNutritionist(String nutritionistUserId) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(nutritionistUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        return mealPlanRepository.findByNutritionistId(nutritionist.getId());
    }

    @Transactional
    public MealPlan updateMealPlan(String nutritionistUserId, String mealPlanId, MealPlanRequest request) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(nutritionistUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        MealPlan mealPlan = mealPlanRepository.findById(mealPlanId)
                .orElseThrow(() -> new ResourceNotFoundException("Plano alimentar não encontrado"));

        // Verificar permissão
        if (!mealPlan.getPatient().getNutritionist().getId().equals(nutritionist.getId())) {
            throw new UnauthorizedException("Você não tem permissão para editar este plano");
        }

        if (request.getName() != null) mealPlan.setName(request.getName());
        if (request.getDescription() != null) mealPlan.setDescription(request.getDescription());
        if (request.getStartDate() != null) mealPlan.setStartDate(request.getStartDate());
        if (request.getEndDate() != null) mealPlan.setEndDate(request.getEndDate());
        if (request.getTargetCalories() != null) mealPlan.setTargetCalories(request.getTargetCalories());
        if (request.getTargetProtein() != null) mealPlan.setTargetProtein(request.getTargetProtein());
        if (request.getTargetCarbs() != null) mealPlan.setTargetCarbs(request.getTargetCarbs());
        if (request.getTargetFats() != null) mealPlan.setTargetFats(request.getTargetFats());

        return mealPlanRepository.save(mealPlan);
    }

    @Transactional
    public void deleteMealPlan(String nutritionistUserId, String mealPlanId) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(nutritionistUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        MealPlan mealPlan = mealPlanRepository.findById(mealPlanId)
                .orElseThrow(() -> new ResourceNotFoundException("Plano alimentar não encontrado"));

        // Verificar permissão
        if (!mealPlan.getPatient().getNutritionist().getId().equals(nutritionist.getId())) {
            throw new UnauthorizedException("Você não tem permissão para deletar este plano");
        }

        mealPlanRepository.delete(mealPlan);
    }

    @Transactional
    public MealPlan updateStatus(String nutritionistUserId, String mealPlanId, MealPlan.Status status) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(nutritionistUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        MealPlan mealPlan = mealPlanRepository.findById(mealPlanId)
                .orElseThrow(() -> new ResourceNotFoundException("Plano alimentar não encontrado"));

        // Verificar permissão
        if (!mealPlan.getPatient().getNutritionist().getId().equals(nutritionist.getId())) {
            throw new UnauthorizedException("Você não tem permissão para alterar este plano");
        }

        mealPlan.setStatus(status);
        return mealPlanRepository.save(mealPlan);
    }
}
