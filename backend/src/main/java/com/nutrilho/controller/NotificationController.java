package com.nutrilho.controller;

import com.nutrilho.dto.response.ApiResponse;
import com.nutrilho.model.Notification;
import com.nutrilho.service.NotificationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@Tag(name = "Notificações", description = "Sistema de notificações")
public class NotificationController {

    private final NotificationService notificationService;

    @GetMapping
    @Operation(summary = "Minhas notificações", description = "Listar todas as notificações do usuário")
    public ResponseEntity<ApiResponse<List<Notification>>> getMyNotifications(
            @AuthenticationPrincipal UserDetails userDetails) {
        List<Notification> response = notificationService.getUserNotifications(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/unread")
    @Operation(summary = "Não lidas", description = "Listar notificações não lidas")
    public ResponseEntity<ApiResponse<List<Notification>>> getUnreadNotifications(
            @AuthenticationPrincipal UserDetails userDetails) {
        List<Notification> response = notificationService.getUnreadNotifications(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/unread/count")
    @Operation(summary = "Contar não lidas", description = "Obter quantidade de notificações não lidas")
    public ResponseEntity<ApiResponse<Long>> countUnreadNotifications(
            @AuthenticationPrincipal UserDetails userDetails) {
        Long count = notificationService.countUnreadNotifications(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(count));
    }

    @PatchMapping("/{id}/read")
    @Operation(summary = "Marcar como lida", description = "Marcar notificação específica como lida")
    public ResponseEntity<ApiResponse<Notification>> markAsRead(@PathVariable String id) {
        Notification response = notificationService.markAsRead(id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PatchMapping("/read-all")
    @Operation(summary = "Marcar todas como lidas", description = "Marcar todas as notificações como lidas")
    public ResponseEntity<ApiResponse<String>> markAllAsRead(
            @AuthenticationPrincipal UserDetails userDetails) {
        notificationService.markAllAsRead(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success("Todas as notificações marcadas como lidas"));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Deletar notificação", description = "Remover notificação específica")
    public ResponseEntity<ApiResponse<String>> deleteNotification(@PathVariable String id) {
        notificationService.deleteNotification(id);
        return ResponseEntity.ok(ApiResponse.success("Notificação deletada"));
    }

    @DeleteMapping("/delete-all")
    @Operation(summary = "Deletar todas", description = "Remover todas as notificações do usuário")
    public ResponseEntity<ApiResponse<String>> deleteAllNotifications(
            @AuthenticationPrincipal UserDetails userDetails) {
        notificationService.deleteAllNotifications(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success("Todas as notificações foram deletadas"));
    }
}
