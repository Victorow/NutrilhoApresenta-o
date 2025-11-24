package com.nutrilho.repository;

import com.nutrilho.model.Video;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface VideoRepository extends JpaRepository<Video, UUID> {
    
    List<Video> findByNutritionistId(UUID nutritionistId);
    
    List<Video> findByCategory(String category);
    
    @Query("SELECT v FROM Video v WHERE LOWER(v.title) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "OR LOWER(v.description) LIKE LOWER(CONCAT('%', :search, '%'))")
    List<Video> searchVideos(@Param("search") String search);
    
    @Query("SELECT v FROM Video v ORDER BY v.views DESC")
    List<Video> findPopularVideos();
}
