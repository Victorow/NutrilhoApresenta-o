package com.nutrilho.service;

import com.nutrilho.exception.ResourceNotFoundException;
import com.nutrilho.model.Nutritionist;
import com.nutrilho.model.Patient;
import com.nutrilho.repository.NutritionistRepository;
import com.nutrilho.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class NutritionistService {

    private final NutritionistRepository nutritionistRepository;
    private final PatientRepository patientRepository;

    public Nutritionist getProfile(String userId) {
        return nutritionistRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));
    }

    @Transactional
    public Nutritionist updateProfile(String userId, Nutritionist updateData) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        if (updateData.getSpecialty() != null) {
            nutritionist.setSpecialty(updateData.getSpecialty());
        }
        if (updateData.getBio() != null) {
            nutritionist.setBio(updateData.getBio());
        }
        if (updateData.getYearsExperience() != null) {
            nutritionist.setYearsExperience(updateData.getYearsExperience());
        }
        if (updateData.getEducation() != null) {
            nutritionist.setEducation(updateData.getEducation());
        }
        if (updateData.getConsultationPrice() != null) {
            nutritionist.setConsultationPrice(updateData.getConsultationPrice());
        }
        if (updateData.getAcceptsNewPatients() != nutritionist.getAcceptsNewPatients()) {
            nutritionist.setAcceptsNewPatients(updateData.getAcceptsNewPatients());
        }

        return nutritionistRepository.save(nutritionist);
    }

    public Map<String, Object> getDashboardStats(String userId) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        Long totalPatients = patientRepository.countByNutritionistId(nutritionist.getId());
        Long activePlans = 0L; // TODO: Implementar contagem de planos ativos

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalPatients", totalPatients);
        stats.put("activePlans", activePlans);
        stats.put("acceptingNewPatients", nutritionist.getAcceptsNewPatients());
        stats.put("specialty", nutritionist.getSpecialty());

        return stats;
    }

    public Nutritionist findByCrn(String crn) {
        return nutritionistRepository.findByCrn(crn)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));
    }

    @Transactional
    public void toggleAcceptingPatients(String userId) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        nutritionist.setAcceptsNewPatients(!nutritionist.getAcceptsNewPatients());
        nutritionistRepository.save(nutritionist);
    }
}
