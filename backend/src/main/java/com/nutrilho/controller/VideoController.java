package com.nutrilho.controller;

import com.nutrilho.dto.request.VideoRequest;
import com.nutrilho.dto.response.ApiResponse;
import com.nutrilho.model.Video;
import com.nutrilho.service.VideoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/videos")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@Tag(name = "Vídeos", description = "Vídeos educativos")
public class VideoController {

    private final VideoService videoService;

    @PostMapping
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Publicar vídeo", description = "Nutricionista publica novo vídeo educativo")
    public ResponseEntity<ApiResponse<Video>> createVideo(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody VideoRequest request) {
        Video response = videoService.createVideo(userDetails.getUsername(), request);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Ver vídeo", description = "Obter detalhes de um vídeo")
    public ResponseEntity<ApiResponse<Video>> getVideoById(@PathVariable String id) {
        Video response = videoService.getVideoById(id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping
    @Operation(summary = "Listar vídeos", description = "Listar todos os vídeos com paginação")
    public ResponseEntity<ApiResponse<Page<Video>>> getAllVideos(Pageable pageable) {
        Page<Video> response = videoService.getAllVideos(pageable);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/search")
    @Operation(summary = "Buscar vídeos", description = "Buscar vídeos por título ou descrição")
    public ResponseEntity<ApiResponse<List<Video>>> searchVideos(@RequestParam String searchTerm) {
        List<Video> response = videoService.searchVideos(searchTerm);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/category/{category}")
    @Operation(summary = "Por categoria", description = "Listar vídeos de uma categoria")
    public ResponseEntity<ApiResponse<List<Video>>> getVideosByCategory(@PathVariable String category) {
        List<Video> response = videoService.getVideosByCategory(category);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/popular")
    @Operation(summary = "Vídeos populares", description = "Obter vídeos mais visualizados")
    public ResponseEntity<ApiResponse<List<Video>>> getPopularVideos() {
        List<Video> response = videoService.getPopularVideos(10);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/nutritionist/my-videos")
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Meus vídeos", description = "Listar vídeos do nutricionista logado")
    public ResponseEntity<ApiResponse<List<Video>>> getMyVideos(
            @AuthenticationPrincipal UserDetails userDetails) {
        List<Video> response = videoService.getVideosByNutritionist(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Atualizar vídeo", description = "Editar vídeo existente")
    public ResponseEntity<ApiResponse<Video>> updateVideo(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable String id,
            @Valid @RequestBody VideoRequest request) {
        Video response = videoService.updateVideo(userDetails.getUsername(), id, request);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('NUTRITIONIST')")
    @Operation(summary = "Deletar vídeo", description = "Remover vídeo")
    public ResponseEntity<ApiResponse<String>> deleteVideo(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable String id) {
        videoService.deleteVideo(userDetails.getUsername(), id);
        return ResponseEntity.ok(ApiResponse.success("Vídeo deletado com sucesso"));
    }

    @PostMapping("/{id}/view")
    @Operation(summary = "Registrar visualização", description = "Incrementar contador de visualizações")
    public ResponseEntity<ApiResponse<Video>> incrementViewCount(@PathVariable String id) {
        Video response = videoService.incrementViewCount(id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PostMapping("/{id}/like")
    @Operation(summary = "Curtir vídeo", description = "Incrementar contador de likes")
    public ResponseEntity<ApiResponse<Video>> likeVideo(@PathVariable String id) {
        Video response = videoService.likeVideo(id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }
}
