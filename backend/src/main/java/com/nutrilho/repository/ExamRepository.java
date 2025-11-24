package com.nutrilho.repository;

import com.nutrilho.model.Exam;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExamRepository extends JpaRepository<Exam, String> {
    
    List<Exam> findByPatientId(String patientId);
    
    List<Exam> findByPatientIdOrderByDateDesc(String patientId);
    
    List<Exam> findByPatientIdAndType(String patientId, String type);
}
