package com.nutrilho.repository;

import com.nutrilho.model.Patient;
import com.nutrilho.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface PatientRepository extends JpaRepository<Patient, String> {
    
    Optional<Patient> findByUser(User user);
    
    Optional<Patient> findByUserId(String userId);
    
    List<Patient> findByNutritionistId(UUID nutritionistId);
    
    @Query("SELECT p FROM Patient p WHERE p.nutritionist.id = :nutritionistId " +
           "AND (LOWER(p.user.name) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "OR LOWER(p.user.email) LIKE LOWER(CONCAT('%', :search, '%')))")
    List<Patient> searchPatientsByNutritionist(@Param("nutritionistId") UUID nutritionistId, 
                                                @Param("search") String search);
    
    Long countByNutritionistId(UUID nutritionistId);
}
