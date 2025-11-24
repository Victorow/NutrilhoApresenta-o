package com.nutrilho.repository;

import com.nutrilho.model.MealPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface MealPlanRepository extends JpaRepository<MealPlan, String> {
    
    List<MealPlan> findByPatientId(String patientId);
    
    List<MealPlan> findByPatientIdAndStatus(String patientId, MealPlan.Status status);
    
    @Query("SELECT mp FROM MealPlan mp WHERE mp.patient.nutritionist.id = :nutritionistId")
    List<MealPlan> findByNutritionistId(UUID nutritionistId);
    
    @Query("SELECT mp FROM MealPlan mp WHERE mp.patient.id = :patientId " +
           "AND mp.status = 'ACTIVE' ORDER BY mp.createdAt DESC")
    List<MealPlan> findActiveMealPlansByPatient(String patientId);
}
