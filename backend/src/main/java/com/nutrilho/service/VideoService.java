package com.nutrilho.service;

import com.nutrilho.dto.request.VideoRequest;
import com.nutrilho.exception.ResourceNotFoundException;
import com.nutrilho.model.Nutritionist;
import com.nutrilho.model.Video;
import com.nutrilho.repository.NutritionistRepository;
import com.nutrilho.repository.VideoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class VideoService {

    private final VideoRepository videoRepository;
    private final NutritionistRepository nutritionistRepository;

    @Transactional
    public Video createVideo(String nutritionistUserId, VideoRequest request) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(nutritionistUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        Video video = Video.builder()
                .nutritionist(nutritionist)
                .title(request.getTitle())
                .description(request.getDescription())
                .url(request.getUrl())
                .thumbnailUrl(request.getThumbnailUrl())
                .duration(request.getDuration())
                .category(request.getCategory())
                .tags(request.getTags())
                .views(0)
                .likes(0)
                .build();

        return videoRepository.save(video);
    }

    public Video getVideoById(String id) {
        return videoRepository.findById(UUID.fromString(id))
                .orElseThrow(() -> new ResourceNotFoundException("Vídeo não encontrado"));
    }

    public List<Video> searchVideos(String searchTerm) {
        return videoRepository.searchVideos(searchTerm);
    }

    public List<Video> getVideosByCategory(String category) {
        return videoRepository.findByCategory(category);
    }

    public List<Video> getPopularVideos(int limit) {
        return videoRepository.findPopularVideos();
    }

    public List<Video> getVideosByNutritionist(String nutritionistUserId) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(nutritionistUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));
        
        return videoRepository.findByNutritionistId(nutritionist.getId());
    }

    @Transactional
    public Video updateVideo(String nutritionistUserId, String videoId, VideoRequest request) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(nutritionistUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        Video video = videoRepository.findById(UUID.fromString(videoId))
                .orElseThrow(() -> new ResourceNotFoundException("Vídeo não encontrado"));

        if (!video.getNutritionist().getId().equals(nutritionist.getId())) {
            throw new ResourceNotFoundException("Você não tem permissão para editar este vídeo");
        }

        if (request.getTitle() != null) video.setTitle(request.getTitle());
        if (request.getDescription() != null) video.setDescription(request.getDescription());
        if (request.getUrl() != null) video.setUrl(request.getUrl());
        if (request.getThumbnailUrl() != null) video.setThumbnailUrl(request.getThumbnailUrl());
        if (request.getDuration() != null) video.setDuration(request.getDuration());
        if (request.getCategory() != null) video.setCategory(request.getCategory());
        if (request.getTags() != null) video.setTags(request.getTags());

        return videoRepository.save(video);
    }

    @Transactional
    public void deleteVideo(String nutritionistUserId, String videoId) {
        Nutritionist nutritionist = nutritionistRepository.findByUserId(nutritionistUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Nutricionista não encontrado"));

        Video video = videoRepository.findById(UUID.fromString(videoId))
                .orElseThrow(() -> new ResourceNotFoundException("Vídeo não encontrado"));

        if (!video.getNutritionist().getId().equals(nutritionist.getId())) {
            throw new ResourceNotFoundException("Você não tem permissão para deletar este vídeo");
        }

        videoRepository.delete(video);
    }

    @Transactional
    public Video incrementViewCount(String videoId) {
        Video video = videoRepository.findById(UUID.fromString(videoId))
                .orElseThrow(() -> new ResourceNotFoundException("Vídeo não encontrado"));

        video.setViews(video.getViews() + 1);
        return videoRepository.save(video);
    }

    @Transactional
    public Video likeVideo(String videoId) {
        Video video = videoRepository.findById(UUID.fromString(videoId))
                .orElseThrow(() -> new ResourceNotFoundException("Vídeo não encontrado"));

        video.setLikes(video.getLikes() + 1);
        return videoRepository.save(video);
    }

    public Page<Video> getAllVideos(Pageable pageable) {
        return videoRepository.findAll(pageable);
    }
}
