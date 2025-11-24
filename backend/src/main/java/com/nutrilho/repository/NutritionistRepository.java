package com.nutrilho.repository;

import com.nutrilho.model.Nutritionist;
import com.nutrilho.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface NutritionistRepository extends JpaRepository<Nutritionist, UUID> {
    
    Optional<Nutritionist> findByUser(User user);
    
    Optional<Nutritionist> findByUserId(String userId);
    
    Boolean existsByCrn(String crn);
    
    Optional<Nutritionist> findByCrn(String crn);
}
