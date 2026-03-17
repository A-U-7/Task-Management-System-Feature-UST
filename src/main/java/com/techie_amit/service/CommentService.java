package com.techie_amit.service;

import com.techie_amit.dto.CommentDto;
import com.techie_amit.entity.Comment;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface CommentService {
    
    // Basic CRUD operations
    CommentDto createComment(CommentDto commentDto);
    Optional<CommentDto> getCommentById(Long id);
    List<CommentDto> getAllComments();
    CommentDto updateComment(Long id, CommentDto commentDto);
    void deleteComment(Long id);
    
    // Comment-specific operations
    List<CommentDto> getCommentsByTask(Long taskId);
    List<CommentDto> getCommentsByUser(Long userId);
    Optional<CommentDto> getCommentWithTaskAndUser(Long id);
    
    // Relationship operations
    List<CommentDto> getCommentsByTaskWithUser(Long taskId);
    List<CommentDto> getCommentsByUserWithTask(Long userId);
    
    // Date-based operations
    List<CommentDto> getCommentsCreatedAfter(LocalDateTime date);
    List<CommentDto> getRecentCommentsByTask(Long taskId);
    List<CommentDto> getRecentCommentsByUser(Long userId);
    
    // Search operations
    List<CommentDto> searchComments(String searchTerm);
    
    // Statistics and analytics
    long countCommentsByTask(Long taskId);
    long countCommentsByUser(Long userId);
    List<Object[]> getCommentStatisticsByUser();
    
    // Batch operations
    List<CommentDto> getCommentsByTaskIds(List<Long> taskIds);
    
    // Advanced operations
    CommentDto addCommentToTask(Long taskId, Long userId, String content);
    void deleteCommentsByTask(Long taskId);
    void deleteCommentsByUser(Long userId);
    
    // Comment management operations
    List<CommentDto> getRecentComments();
    List<CommentDto> getCommentsByDateRange(LocalDateTime start, LocalDateTime end);
}
