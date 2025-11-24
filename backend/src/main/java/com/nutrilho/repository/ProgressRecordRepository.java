package com.nutrilho.repository;

import com.nutrilho.model.ProgressRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ProgressRecordRepository extends JpaRepository<ProgressRecord, String> {
    
    List<ProgressRecord> findByPatientId(String patientId);
    
    List<ProgressRecord> findByPatientIdOrderByDateDesc(String patientId);
    
    @Query("SELECT pr FROM ProgressRecord pr WHERE pr.patient.id = :patientId " +
           "AND pr.date BETWEEN :startDate AND :endDate ORDER BY pr.date ASC")
    List<ProgressRecord> findByPatientIdAndDateBetween(String patientId, LocalDate startDate, LocalDate endDate);
}
