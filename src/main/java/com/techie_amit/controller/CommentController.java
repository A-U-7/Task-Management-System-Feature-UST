package com.techie_amit.controller;

import com.techie_amit.dto.ApiResponse;
import com.techie_amit.dto.CommentDto;
import com.techie_amit.service.CommentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.time.LocalDateTime;
import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/comments")
@RequiredArgsConstructor
public class CommentController {
    
    private final CommentService commentService;
    
    @PostMapping
    public ResponseEntity<ApiResponse<CommentDto>> createComment(@Valid @RequestBody CommentDto commentDto) {
        log.info("Creating new comment for task: {}", commentDto.getTaskId());
        CommentDto createdComment = commentService.createComment(commentDto);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.created(createdComment, "Comment created successfully"));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<CommentDto>> getCommentById(@PathVariable Long id) {
        log.info("Fetching comment with ID: {}", id);
        return commentService.getCommentById(id)
                .map(comment -> ResponseEntity.ok(ApiResponse.success(comment, "Comment retrieved successfully")))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<CommentDto>>> getAllComments() {
        log.info("Fetching all comments");
        List<CommentDto> comments = commentService.getAllComments();
        return ResponseEntity.ok(ApiResponse.success(comments, "All comments retrieved successfully"));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<CommentDto>> updateComment(@PathVariable Long id, @Valid @RequestBody CommentDto commentDto) {
        log.info("Updating comment with ID: {}", id);
        CommentDto updatedComment = commentService.updateComment(id, commentDto);
        return ResponseEntity.ok(ApiResponse.updated(updatedComment, "Comment updated successfully"));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteComment(@PathVariable Long id) {
        log.info("Deleting comment with ID: {}", id);
        commentService.deleteComment(id);
        return ResponseEntity.ok(ApiResponse.deleted("Comment deleted successfully"));
    }
    
    @GetMapping("/task/{taskId}")
    public ResponseEntity<ApiResponse<List<CommentDto>>> getCommentsByTask(@PathVariable Long taskId) {
        log.info("Fetching comments for task ID: {}", taskId);
        List<CommentDto> comments = commentService.getCommentsByTask(taskId);
        return ResponseEntity.ok(ApiResponse.success(comments, "Comments retrieved successfully"));
    }
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<CommentDto>>> getCommentsByUser(@PathVariable Long userId) {
        log.info("Fetching comments for user ID: {}", userId);
        List<CommentDto> comments = commentService.getCommentsByUser(userId);
        return ResponseEntity.ok(ApiResponse.success(comments, "Comments retrieved successfully"));
    }
    
    @GetMapping("/{id}/with-task-and-user")
    public ResponseEntity<ApiResponse<CommentDto>> getCommentWithTaskAndUser(@PathVariable Long id) {
        log.info("Fetching comment with task and user for ID: {}", id);
        return commentService.getCommentWithTaskAndUser(id)
                .map(comment -> ResponseEntity.ok(ApiResponse.success(comment, "Comment with task and user retrieved successfully")))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/task/{taskId}/with-user")
    public ResponseEntity<ApiResponse<List<CommentDto>>> getCommentsByTaskWithUser(@PathVariable Long taskId) {
        log.info("Fetching comments for task {} with user info", taskId);
        List<CommentDto> comments = commentService.getCommentsByTaskWithUser(taskId);
        return ResponseEntity.ok(ApiResponse.success(comments, "Comments retrieved successfully"));
    }
    
    @GetMapping("/user/{userId}/with-task")
    public ResponseEntity<ApiResponse<List<CommentDto>>> getCommentsByUserWithTask(@PathVariable Long userId) {
        log.info("Fetching comments for user {} with task info", userId);
        List<CommentDto> comments = commentService.getCommentsByUserWithTask(userId);
        return ResponseEntity.ok(ApiResponse.success(comments, "Comments retrieved successfully"));
    }
    
    @GetMapping("/created-after")
    public ResponseEntity<ApiResponse<List<CommentDto>>> getCommentsCreatedAfter(@RequestParam LocalDateTime date) {
        log.info("Fetching comments created after: {}", date);
        List<CommentDto> comments = commentService.getCommentsCreatedAfter(date);
        return ResponseEntity.ok(ApiResponse.success(comments, "Comments retrieved successfully"));
    }
    
    @GetMapping("/task/{taskId}/recent")
    public ResponseEntity<ApiResponse<List<CommentDto>>> getRecentCommentsByTask(@PathVariable Long taskId) {
        log.info("Fetching recent comments for task: {}", taskId);
        List<CommentDto> comments = commentService.getRecentCommentsByTask(taskId);
        return ResponseEntity.ok(ApiResponse.success(comments, "Recent comments retrieved successfully"));
    }
    
    @GetMapping("/user/{userId}/recent")
    public ResponseEntity<ApiResponse<List<CommentDto>>> getRecentCommentsByUser(@PathVariable Long userId) {
        log.info("Fetching recent comments for user: {}", userId);
        List<CommentDto> comments = commentService.getRecentCommentsByUser(userId);
        return ResponseEntity.ok(ApiResponse.success(comments, "Recent comments retrieved successfully"));
    }
    
    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<CommentDto>>> searchComments(@RequestParam String searchTerm) {
        log.info("Searching comments with term: {}", searchTerm);
        List<CommentDto> comments = commentService.searchComments(searchTerm);
        return ResponseEntity.ok(ApiResponse.success(comments, "Comments retrieved successfully"));
    }
    
    @GetMapping("/task/{taskId}/count")
    public ResponseEntity<ApiResponse<Long>> countCommentsByTask(@PathVariable Long taskId) {
        log.info("Counting comments for task ID: {}", taskId);
        long count = commentService.countCommentsByTask(taskId);
        return ResponseEntity.ok(ApiResponse.success(count, "Comment count retrieved successfully"));
    }
    
    @GetMapping("/user/{userId}/count")
    public ResponseEntity<ApiResponse<Long>> countCommentsByUser(@PathVariable Long userId) {
        log.info("Counting comments for user ID: {}", userId);
        long count = commentService.countCommentsByUser(userId);
        return ResponseEntity.ok(ApiResponse.success(count, "Comment count retrieved successfully"));
    }
    
    @GetMapping("/statistics")
    public ResponseEntity<ApiResponse<List<Object[]>>> getCommentStatisticsByUser() {
        log.info("Fetching comment statistics by user");
        List<Object[]> statistics = commentService.getCommentStatisticsByUser();
        return ResponseEntity.ok(ApiResponse.success(statistics, "Comment statistics retrieved successfully"));
    }
    
    @PostMapping("/batch")
    public ResponseEntity<ApiResponse<List<CommentDto>>> getCommentsByTaskIds(@RequestBody List<Long> taskIds) {
        log.info("Fetching comments for tasks: {}", taskIds);
        List<CommentDto> comments = commentService.getCommentsByTaskIds(taskIds);
        return ResponseEntity.ok(ApiResponse.success(comments, "Comments retrieved successfully"));
    }
    
    @PostMapping("/task/{taskId}/user/{userId}")
    public ResponseEntity<ApiResponse<CommentDto>> addCommentToTask(
            @PathVariable Long taskId, @PathVariable Long userId, @RequestParam String content) {
        log.info("Adding comment to task {} by user {}", taskId, userId);
        CommentDto comment = commentService.addCommentToTask(taskId, userId, content);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.created(comment, "Comment added successfully"));
    }
    
    @DeleteMapping("/task/{taskId}")
    public ResponseEntity<ApiResponse<Void>> deleteCommentsByTask(@PathVariable Long taskId) {
        log.info("Deleting all comments for task: {}", taskId);
        commentService.deleteCommentsByTask(taskId);
        return ResponseEntity.ok(ApiResponse.deleted("All comments for task deleted successfully"));
    }
    
    @DeleteMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<Void>> deleteCommentsByUser(@PathVariable Long userId) {
        log.info("Deleting all comments by user: {}", userId);
        commentService.deleteCommentsByUser(userId);
        return ResponseEntity.ok(ApiResponse.deleted("All comments by user deleted successfully"));
    }
    
    @GetMapping("/recent")
    public ResponseEntity<ApiResponse<List<CommentDto>>> getRecentComments() {
        log.info("Fetching recent comments");
        List<CommentDto> comments = commentService.getRecentComments();
        return ResponseEntity.ok(ApiResponse.success(comments, "Recent comments retrieved successfully"));
    }
    
    @GetMapping("/date-range")
    public ResponseEntity<ApiResponse<List<CommentDto>>> getCommentsByDateRange(
            @RequestParam LocalDateTime start, @RequestParam LocalDateTime end) {
        log.info("Fetching comments between {} and {}", start, end);
        List<CommentDto> comments = commentService.getCommentsByDateRange(start, end);
        return ResponseEntity.ok(ApiResponse.success(comments, "Comments retrieved successfully"));
    }
}
