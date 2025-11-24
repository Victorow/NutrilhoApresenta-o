package com.nutrilho.repository;

import com.nutrilho.model.Consultation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ConsultationRepository extends JpaRepository<Consultation, String> {
    
    List<Consultation> findByPatientId(String patientId);
    
    List<Consultation> findByPatientIdOrderByDateDesc(String patientId);
    
    @Query("SELECT c FROM Consultation c WHERE c.patient.id = :patientId " +
           "AND c.status = :status ORDER BY c.date DESC")
    List<Consultation> findByPatientIdAndStatus(String patientId, Consultation.Status status);
    
    @Query("SELECT c FROM Consultation c WHERE c.patient.nutritionist.id = :nutritionistId " +
           "AND c.date >= :startDate ORDER BY c.date ASC")
    List<Consultation> findUpcomingConsultations(String nutritionistId, LocalDateTime startDate);
}
