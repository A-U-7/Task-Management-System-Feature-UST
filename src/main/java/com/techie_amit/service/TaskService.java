package com.techie_amit.service;

import com.techie_amit.dto.TaskDto;
import com.techie_amit.entity.Task;
import com.techie_amit.utility.Priority;
import com.techie_amit.utility.TaskStatus;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface TaskService {
    
    // Basic CRUD operations
    TaskDto createTask(TaskDto taskDto);
    Optional<TaskDto> getTaskById(Long id);
    List<TaskDto> getAllTasks();
    TaskDto updateTask(Long id, TaskDto taskDto);
    void deleteTask(Long id);
    
    // Task-specific operations
    List<TaskDto> getTasksByProject(Long projectId);
    List<TaskDto> getTasksByAssignee(Long assigneeId);
    Optional<TaskDto> getTaskWithRelationships(Long id);
    List<TaskDto> getTasksWithRelationships();
    
    // Status and priority operations
    List<TaskDto> getTasksByStatus(TaskStatus status);
    List<TaskDto> getTasksByPriority(Priority priority);
    List<TaskDto> getTasksByProjectAndStatus(Long projectId, TaskStatus status);
    
    // Date-based operations
    List<TaskDto> getOverdueTasks();
    List<TaskDto> getTasksDueSoon(LocalDateTime start, LocalDateTime end);
    
    // Search and pagination
    List<TaskDto> searchTasks(TaskStatus status, Priority priority, Long assigneeId, Long projectId);
    List<TaskDto> searchTasks(String searchTerm);
    
    // Statistics and analytics
    long countTasksByProject(Long projectId);
    long countTasksByAssignee(Long assigneeId);
    List<Object[]> getTaskStatisticsByProject();
    
    // Task management operations
    TaskDto assignTask(Long taskId, Long assigneeId);
    TaskDto updateTaskStatus(Long taskId, TaskStatus status);
    TaskDto updateTaskPriority(Long taskId, Priority priority);
    
    // Advanced operations
    List<TaskDto> getTasksByProjectWithAssignee(Long projectId);
    List<TaskDto> getCompletedTasks();
    List<TaskDto> getPendingTasks();
    List<TaskDto> getInProgressTasks();
}
