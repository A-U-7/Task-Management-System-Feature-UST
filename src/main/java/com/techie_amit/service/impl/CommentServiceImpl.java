package com.techie_amit.service.impl;

import com.techie_amit.dto.CommentDto;
import com.techie_amit.entity.Comment;
import com.techie_amit.exception.ResourceNotFoundException;
import com.techie_amit.mapper.CommentMapper;
import com.techie_amit.repository.CommentRepository;
import com.techie_amit.service.CommentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class CommentServiceImpl implements CommentService {
    
    private final CommentRepository commentRepository;
    private final CommentMapper commentMapper;
    
    @Override
    public CommentDto createComment(CommentDto commentDto) {
        log.info("Creating new comment for task: {}", commentDto.getTaskId());
        Comment comment = commentMapper.toEntity(commentDto);
        Comment savedComment = commentRepository.save(comment);
        return commentMapper.toDto(savedComment);
    }
    
    @Override
    @Transactional(readOnly = true)
    public Optional<CommentDto> getCommentById(Long id) {
        log.debug("Fetching comment with ID: {}", id);
        return commentRepository.findById(id)
                .map(commentMapper::toDto);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<CommentDto> getAllComments() {
        log.debug("Fetching all comments");
        List<Comment> comments = commentRepository.findAll();
        return commentMapper.toDtoList(comments);
    }
    
    @Override
    public CommentDto updateComment(Long id, CommentDto commentDto) {
        log.info("Updating comment with ID: {}", id);
        Comment existingComment = commentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Comment", id));
        
        // Update fields
        existingComment.setContent(commentDto.getContent());
        existingComment.setTaskId(commentDto.getTaskId());
        existingComment.setUserId(commentDto.getUserId());
        
        Comment updatedComment = commentRepository.save(existingComment);
        return commentMapper.toDto(updatedComment);
    }
    
    @Override
    public void deleteComment(Long id) {
        log.info("Deleting comment with ID: {}", id);
        if (!commentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Comment", id);
        }
        commentRepository.deleteById(id);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<CommentDto> getCommentsByTask(Long taskId) {
        log.debug("Fetching comments by task ID: {}", taskId);
        List<Comment> comments = commentRepository.findByTaskId(taskId);
        return commentMapper.toDtoList(comments);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<CommentDto> getCommentsByUser(Long userId) {
        log.debug("Fetching comments by user ID: {}", userId);
        List<Comment> comments = commentRepository.findByUserId(userId);
        return commentMapper.toDtoList(comments);
    }
    
    @Override
    @Transactional(readOnly = true)
    public Optional<CommentDto> getCommentWithTaskAndUser(Long id) {
        log.debug("Fetching comment with task and user for ID: {}", id);
        Comment comment = commentRepository.findByIdWithTaskAndUser(id);
        return comment != null ? Optional.of(commentMapper.toDto(comment)) : Optional.empty();
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<CommentDto> getCommentsByTaskWithUser(Long taskId) {
        log.debug("Fetching comments by task {} with user", taskId);
        List<Comment> comments = commentRepository.findByTaskIdWithUser(taskId);
        return commentMapper.toDtoList(comments);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<CommentDto> getCommentsByUserWithTask(Long userId) {
        log.debug("Fetching comments by user {} with task", userId);
        List<Comment> comments = commentRepository.findByUserIdWithTask(userId);
        return commentMapper.toDtoList(comments);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<CommentDto> getCommentsCreatedAfter(LocalDateTime date) {
        log.debug("Fetching comments created after: {}", date);
        List<Comment> comments = commentRepository.findByCreatedAtAfter(date);
        return commentMapper.toDtoList(comments);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<CommentDto> getRecentCommentsByTask(Long taskId) {
        log.debug("Fetching recent comments for task: {}", taskId);
        List<Comment> comments = commentRepository.findRecentCommentsByTask(taskId);
        return commentMapper.toDtoList(comments);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<CommentDto> getRecentCommentsByUser(Long userId) {
        log.debug("Fetching recent comments for user: {}", userId);
        List<Comment> comments = commentRepository.findRecentCommentsByUser(userId);
        return commentMapper.toDtoList(comments);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<CommentDto> searchComments(String searchTerm) {
        log.debug("Searching comments with term: {}", searchTerm);
        List<Comment> comments = commentRepository.searchComments(searchTerm);
        return commentMapper.toDtoList(comments);
    }
    
    @Override
    @Transactional(readOnly = true)
    public long countCommentsByTask(Long taskId) {
        log.debug("Counting comments for task ID: {}", taskId);
        return commentRepository.countByTaskId(taskId);
    }
    
    @Override
    @Transactional(readOnly = true)
    public long countCommentsByUser(Long userId) {
        log.debug("Counting comments for user ID: {}", userId);
        return commentRepository.countByUserId(userId);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<Object[]> getCommentStatisticsByUser() {
        log.debug("Fetching comment statistics by user");
        return commentRepository.getCommentStatisticsByUser();
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<CommentDto> getCommentsByTaskIds(List<Long> taskIds) {
        log.debug("Fetching comments for tasks: {}", taskIds);
        List<Comment> comments = commentRepository.findByTaskIds(taskIds);
        return commentMapper.toDtoList(comments);
    }
    
    @Override
    public CommentDto addCommentToTask(Long taskId, Long userId, String content) {
        log.info("Adding comment to task {} by user {}", taskId, userId);
        Comment comment = new Comment();
        comment.setTaskId(taskId);
        comment.setUserId(userId);
        comment.setContent(content);
        
        Comment savedComment = commentRepository.save(comment);
        return commentMapper.toDto(savedComment);
    }
    
    @Override
    public void deleteCommentsByTask(Long taskId) {
        log.info("Deleting all comments for task: {}", taskId);
        List<Comment> comments = commentRepository.findByTaskId(taskId);
        commentRepository.deleteAll(comments);
    }
    
    @Override
    public void deleteCommentsByUser(Long userId) {
        log.info("Deleting all comments by user: {}", userId);
        List<Comment> comments = commentRepository.findByUserId(userId);
        commentRepository.deleteAll(comments);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<CommentDto> getRecentComments() {
        log.debug("Fetching recent comments");
        List<Comment> comments = commentRepository.findAll();
        return commentMapper.toDtoList(comments)
                .stream()
                .sorted((c1, c2) -> c2.getCreatedAt().compareTo(c1.getCreatedAt()))
                .limit(100) // Limit to recent 100 comments
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<CommentDto> getCommentsByDateRange(LocalDateTime start, LocalDateTime end) {
        log.debug("Fetching comments between {} and {}", start, end);
        List<Comment> allComments = commentRepository.findAll();
        return commentMapper.toDtoList(allComments)
                .stream()
                .filter(comment -> !comment.getCreatedAt().isBefore(start) && !comment.getCreatedAt().isAfter(end))
                .collect(Collectors.toList());
    }
}
