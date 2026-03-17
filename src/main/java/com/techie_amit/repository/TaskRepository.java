package com.techie_amit.repository;

import com.techie_amit.entity.Task;
import com.techie_amit.utility.Priority;
import com.techie_amit.utility.TaskStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    
    // Find tasks by project
    List<Task> findByProjectId(Long projectId);
    
    // Find tasks by assignee
    List<Task> findByAssigneeId(Long assigneeId);
    
    // Find tasks by project with assignee
    @Query("SELECT t FROM Task t LEFT JOIN FETCH t.assignee WHERE t.project.id = :projectId")
    List<Task> findByProjectIdWithAssignee(@Param("projectId") Long projectId);
    
    // Find tasks with all relationships
    @Query("SELECT t FROM Task t LEFT JOIN FETCH t.project LEFT JOIN FETCH t.assignee LEFT JOIN FETCH t.comments")
    List<Task> findAllWithRelationships();
    
    // Find task by ID with all relationships
    @Query("SELECT t FROM Task t LEFT JOIN FETCH t.project LEFT JOIN FETCH t.assignee LEFT JOIN FETCH t.comments WHERE t.id = :id")
    Optional<Task> findByIdWithRelationships(@Param("id") Long id);
    
    // Find tasks by project with assignee
    @Query("SELECT t FROM Task t LEFT JOIN FETCH t.assignee WHERE t.project.id = :projectId")
    List<Task> findByProjectWithAssignee(@Param("projectId") Long projectId);
    
    // Find overdue tasks
    @Query("SELECT t FROM Task t WHERE t.dueDate < :now AND t.status NOT IN ('DONE', 'CANCELLED')")
    List<Task> findOverdueTasks(@Param("now") LocalDateTime now);
    
    // Find tasks by status
    List<Task> findByStatus(TaskStatus status);
    
    // Find tasks by priority
    List<Task> findByPriority(Priority priority);
    
    // Find tasks by project and status
    List<Task> findByProjectIdAndStatus(Long projectId, TaskStatus status);
    
    // Count tasks by project
    @Query("SELECT COUNT(t) FROM Task t WHERE t.project.id = :projectId")
    long countByProjectId(@Param("projectId") Long projectId);
    
    // Count tasks by assignee
    @Query("SELECT COUNT(t) FROM Task t WHERE t.assignee.id = :assigneeId")
    long countByAssigneeId(@Param("assigneeId") Long assigneeId);
    
    // Task statistics by project
    @Query("SELECT t.project.id, t.status, COUNT(t) FROM Task t GROUP BY t.project.id, t.status")
    List<Object[]> getTaskStatisticsByProject();
    
    // Complex search with pagination
    @Query("SELECT t FROM Task t WHERE " +
           "(:status IS NULL OR t.status = :status) AND " +
           "(:priority IS NULL OR t.priority = :priority) AND " +
           "(:assigneeId IS NULL OR t.assignee.id = :assigneeId) AND " +
           "(:projectId IS NULL OR t.project.id = :projectId)")
    Page<Task> searchTasks(@Param("status") TaskStatus status,
                         @Param("priority") Priority priority,
                         @Param("assigneeId") Long assigneeId,
                         @Param("projectId") Long projectId,
                         Pageable pageable);
    
    // Find tasks due soon
    @Query("SELECT t FROM Task t WHERE t.dueDate BETWEEN :start AND :end AND t.status NOT IN ('DONE', 'CANCELLED')")
    List<Task> findTasksDueSoon(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);
    
    // Search tasks by title or description
    @Query("SELECT t FROM Task t WHERE " +
           "LOWER(t.title) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(t.description) LIKE LOWER(CONCAT('%', :searchTerm, '%'))")
    List<Task> searchTasks(@Param("searchTerm") String searchTerm);
}
