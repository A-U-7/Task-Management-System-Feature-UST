package com.techie_amit.repository;

import com.techie_amit.entity.Comment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface CommentRepository extends JpaRepository<Comment, Long> {
    
    // Find comments by task
    List<Comment> findByTaskId(Long taskId);
    
    // Find comments by user
    List<Comment> findByUserId(Long userId);
    
    // Find comments by task with user
    @Query("SELECT c FROM Comment c LEFT JOIN FETCH c.user WHERE c.task.id = :taskId")
    List<Comment> findByTaskIdWithUser(@Param("taskId") Long taskId);
    
    // Find comments by user with task
    @Query("SELECT c FROM Comment c LEFT JOIN FETCH c.task WHERE c.user.id = :userId")
    List<Comment> findByUserIdWithTask(@Param("userId") Long userId);
    
    // Find comment by ID with task and user
    @Query("SELECT c FROM Comment c LEFT JOIN FETCH c.task LEFT JOIN FETCH c.user WHERE c.id = :id")
    Comment findByIdWithTaskAndUser(@Param("id") Long id);
    
    // Count comments by task
    @Query("SELECT COUNT(c) FROM Comment c WHERE c.task.id = :taskId")
    long countByTaskId(@Param("taskId") Long taskId);
    
    // Count comments by user
    @Query("SELECT COUNT(c) FROM Comment c WHERE c.user.id = :userId")
    long countByUserId(@Param("userId") Long userId);
    
    // Find comments created after date
    List<Comment> findByCreatedAtAfter(LocalDateTime date);
    
    // Find recent comments by task
    @Query("SELECT c FROM Comment c WHERE c.task.id = :taskId ORDER BY c.createdAt DESC")
    List<Comment> findRecentCommentsByTask(@Param("taskId") Long taskId);
    
    // Find recent comments by user
    @Query("SELECT c FROM Comment c WHERE c.user.id = :userId ORDER BY c.createdAt DESC")
    List<Comment> findRecentCommentsByUser(@Param("userId") Long userId);
    
    // Search comments by content
    @Query("SELECT c FROM Comment c WHERE " +
           "LOWER(c.content) LIKE LOWER(CONCAT('%', :searchTerm, '%'))")
    List<Comment> searchComments(@Param("searchTerm") String searchTerm);
    
    // Find comments with content statistics
    @Query("SELECT c.user.id, COUNT(c), MAX(c.createdAt) FROM Comment c GROUP BY c.user.id")
    List<Object[]> getCommentStatisticsByUser();
    
    // Find comments by multiple tasks
    @Query("SELECT c FROM Comment c WHERE c.task.id IN :taskIds ORDER BY c.createdAt DESC")
    List<Comment> findByTaskIds(@Param("taskIds") List<Long> taskIds);
}
