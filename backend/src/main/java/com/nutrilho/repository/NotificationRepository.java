package com.nutrilho.repository;

import com.nutrilho.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, String> {
    
    List<Notification> findByUserIdOrderByTimestampDesc(String userId);
    
    List<Notification> findByUserId(String userId);
    
    List<Notification> findByUserIdAndRead(String userId, Boolean read);
    
    Long countByUserIdAndRead(String userId, Boolean read);
    
    @Query("SELECT n FROM Notification n WHERE n.user.id = :userId AND n.read = false " +
           "ORDER BY n.timestamp DESC")
    List<Notification> findUnreadNotifications(String userId);
    
    @Query("SELECT COUNT(n) FROM Notification n WHERE n.user.id = :userId AND n.read = false")
    Long countUnreadNotifications(String userId);
}
