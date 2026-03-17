package com.techie_amit.controller;

import com.techie_amit.dto.ApiResponse;
import com.techie_amit.dto.TaskDto;
import com.techie_amit.service.TaskService;
import com.techie_amit.utility.Priority;
import com.techie_amit.utility.TaskStatus;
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
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
public class TaskController {
    
    private final TaskService taskService;
    
    @PostMapping
    public ResponseEntity<ApiResponse<TaskDto>> createTask(@Valid @RequestBody TaskDto taskDto) {
        log.info("Creating new task: {}", taskDto.getTitle());
        TaskDto createdTask = taskService.createTask(taskDto);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.created(createdTask, "Task created successfully"));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<TaskDto>> getTaskById(@PathVariable Long id) {
        log.info("Fetching task with ID: {}", id);
        return taskService.getTaskById(id)
                .map(task -> ResponseEntity.ok(ApiResponse.success(task, "Task retrieved successfully")))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<TaskDto>>> getAllTasks() {
        log.info("Fetching all tasks");
        List<TaskDto> tasks = taskService.getAllTasks();
        return ResponseEntity.ok(ApiResponse.success(tasks, "All tasks retrieved successfully"));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<TaskDto>> updateTask(@PathVariable Long id, @Valid @RequestBody TaskDto taskDto) {
        log.info("Updating task with ID: {}", id);
        TaskDto updatedTask = taskService.updateTask(id, taskDto);
        return ResponseEntity.ok(ApiResponse.updated(updatedTask, "Task updated successfully"));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteTask(@PathVariable Long id) {
        log.info("Deleting task with ID: {}", id);
        taskService.deleteTask(id);
        return ResponseEntity.ok(ApiResponse.deleted("Task deleted successfully"));
    }
    
    @GetMapping("/project/{projectId}")
    public ResponseEntity<ApiResponse<List<TaskDto>>> getTasksByProject(@PathVariable Long projectId) {
        log.info("Fetching tasks for project ID: {}", projectId);
        List<TaskDto> tasks = taskService.getTasksByProject(projectId);
        return ResponseEntity.ok(ApiResponse.success(tasks, "Tasks retrieved successfully"));
    }
    
    @GetMapping("/assignee/{assigneeId}")
    public ResponseEntity<ApiResponse<List<TaskDto>>> getTasksByAssignee(@PathVariable Long assigneeId) {
        log.info("Fetching tasks for assignee ID: {}", assigneeId);
        List<TaskDto> tasks = taskService.getTasksByAssignee(assigneeId);
        return ResponseEntity.ok(ApiResponse.success(tasks, "Tasks retrieved successfully"));
    }
    
    @GetMapping("/{id}/with-relationships")
    public ResponseEntity<ApiResponse<TaskDto>> getTaskWithRelationships(@PathVariable Long id) {
        log.info("Fetching task with relationships for ID: {}", id);
        return taskService.getTaskWithRelationships(id)
                .map(task -> ResponseEntity.ok(ApiResponse.success(task, "Task with relationships retrieved successfully")))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/with-relationships")
    public ResponseEntity<ApiResponse<List<TaskDto>>> getTasksWithRelationships() {
        log.info("Fetching all tasks with relationships");
        List<TaskDto> tasks = taskService.getTasksWithRelationships();
        return ResponseEntity.ok(ApiResponse.success(tasks, "Tasks with relationships retrieved successfully"));
    }
    
    @GetMapping("/status/{status}")
    public ResponseEntity<ApiResponse<List<TaskDto>>> getTasksByStatus(@PathVariable TaskStatus status) {
        log.info("Fetching tasks with status: {}", status);
        List<TaskDto> tasks = taskService.getTasksByStatus(status);
        return ResponseEntity.ok(ApiResponse.success(tasks, "Tasks retrieved successfully"));
    }
    
    @GetMapping("/priority/{priority}")
    public ResponseEntity<ApiResponse<List<TaskDto>>> getTasksByPriority(@PathVariable Priority priority) {
        log.info("Fetching tasks with priority: {}", priority);
        List<TaskDto> tasks = taskService.getTasksByPriority(priority);
        return ResponseEntity.ok(ApiResponse.success(tasks, "Tasks retrieved successfully"));
    }
    
    @GetMapping("/project/{projectId}/status/{status}")
    public ResponseEntity<ApiResponse<List<TaskDto>>> getTasksByProjectAndStatus(
            @PathVariable Long projectId, @PathVariable TaskStatus status) {
        log.info("Fetching tasks for project {} with status {}", projectId, status);
        List<TaskDto> tasks = taskService.getTasksByProjectAndStatus(projectId, status);
        return ResponseEntity.ok(ApiResponse.success(tasks, "Tasks retrieved successfully"));
    }
    
    @GetMapping("/overdue")
    public ResponseEntity<ApiResponse<List<TaskDto>>> getOverdueTasks() {
        log.info("Fetching overdue tasks");
        List<TaskDto> tasks = taskService.getOverdueTasks();
        return ResponseEntity.ok(ApiResponse.success(tasks, "Overdue tasks retrieved successfully"));
    }
    
    @GetMapping("/due-soon")
    public ResponseEntity<ApiResponse<List<TaskDto>>> getTasksDueSoon(
            @RequestParam LocalDateTime start, @RequestParam LocalDateTime end) {
        log.info("Fetching tasks due between {} and {}", start, end);
        List<TaskDto> tasks = taskService.getTasksDueSoon(start, end);
        return ResponseEntity.ok(ApiResponse.success(tasks, "Tasks retrieved successfully"));
    }
    
    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<TaskDto>>> searchTasks(
            @RequestParam(required = false) TaskStatus status,
            @RequestParam(required = false) Priority priority,
            @RequestParam(required = false) Long assigneeId,
            @RequestParam(required = false) Long projectId) {
        log.info("Searching tasks with filters - status: {}, priority: {}, assignee: {}, project: {}", 
                status, priority, assigneeId, projectId);
        List<TaskDto> tasks = taskService.searchTasks(status, priority, assigneeId, projectId);
        return ResponseEntity.ok(ApiResponse.success(tasks, "Tasks retrieved successfully"));
    }
    
    @GetMapping("/search/term")
    public ResponseEntity<ApiResponse<List<TaskDto>>> searchTasksByTerm(@RequestParam String searchTerm) {
        log.info("Searching tasks with term: {}", searchTerm);
        List<TaskDto> tasks = taskService.searchTasks(searchTerm);
        return ResponseEntity.ok(ApiResponse.success(tasks, "Tasks retrieved successfully"));
    }
    
    @GetMapping("/project/{projectId}/count")
    public ResponseEntity<ApiResponse<Long>> countTasksByProject(@PathVariable Long projectId) {
        log.info("Counting tasks for project ID: {}", projectId);
        long count = taskService.countTasksByProject(projectId);
        return ResponseEntity.ok(ApiResponse.success(count, "Task count retrieved successfully"));
    }
    
    @GetMapping("/assignee/{assigneeId}/count")
    public ResponseEntity<ApiResponse<Long>> countTasksByAssignee(@PathVariable Long assigneeId) {
        log.info("Counting tasks for assignee ID: {}", assigneeId);
        long count = taskService.countTasksByAssignee(assigneeId);
        return ResponseEntity.ok(ApiResponse.success(count, "Task count retrieved successfully"));
    }
    
    @GetMapping("/statistics")
    public ResponseEntity<ApiResponse<List<Object[]>>> getTaskStatisticsByProject() {
        log.info("Fetching task statistics by project");
        List<Object[]> statistics = taskService.getTaskStatisticsByProject();
        return ResponseEntity.ok(ApiResponse.success(statistics, "Task statistics retrieved successfully"));
    }
    
    @PostMapping("/{taskId}/assign")
    public ResponseEntity<ApiResponse<TaskDto>> assignTask(@PathVariable Long taskId, @RequestParam Long assigneeId) {
        log.info("Assigning task {} to user {}", taskId, assigneeId);
        TaskDto task = taskService.assignTask(taskId, assigneeId);
        return ResponseEntity.ok(ApiResponse.success(task, "Task assigned successfully"));
    }
    
    @PutMapping("/{taskId}/status")
    public ResponseEntity<ApiResponse<TaskDto>> updateTaskStatus(
            @PathVariable Long taskId, @RequestParam TaskStatus status) {
        log.info("Updating task {} status to {}", taskId, status);
        TaskDto task = taskService.updateTaskStatus(taskId, status);
        return ResponseEntity.ok(ApiResponse.success(task, "Task status updated successfully"));
    }
    
    @PutMapping("/{taskId}/priority")
    public ResponseEntity<ApiResponse<TaskDto>> updateTaskPriority(
            @PathVariable Long taskId, @RequestParam Priority priority) {
        log.info("Updating task {} priority to {}", taskId, priority);
        TaskDto task = taskService.updateTaskPriority(taskId, priority);
        return ResponseEntity.ok(ApiResponse.success(task, "Task priority updated successfully"));
    }
    
    @GetMapping("/project/{projectId}/with-assignee")
    public ResponseEntity<ApiResponse<List<TaskDto>>> getTasksByProjectWithAssignee(@PathVariable Long projectId) {
        log.info("Fetching tasks for project {} with assignee info", projectId);
        List<TaskDto> tasks = taskService.getTasksByProjectWithAssignee(projectId);
        return ResponseEntity.ok(ApiResponse.success(tasks, "Tasks retrieved successfully"));
    }
    
    @GetMapping("/completed")
    public ResponseEntity<ApiResponse<List<TaskDto>>> getCompletedTasks() {
        log.info("Fetching completed tasks");
        List<TaskDto> tasks = taskService.getCompletedTasks();
        return ResponseEntity.ok(ApiResponse.success(tasks, "Completed tasks retrieved successfully"));
    }
    
    @GetMapping("/pending")
    public ResponseEntity<ApiResponse<List<TaskDto>>> getPendingTasks() {
        log.info("Fetching pending tasks");
        List<TaskDto> tasks = taskService.getPendingTasks();
        return ResponseEntity.ok(ApiResponse.success(tasks, "Pending tasks retrieved successfully"));
    }
    
    @GetMapping("/in-progress")
    public ResponseEntity<ApiResponse<List<TaskDto>>> getInProgressTasks() {
        log.info("Fetching in-progress tasks");
        List<TaskDto> tasks = taskService.getInProgressTasks();
        return ResponseEntity.ok(ApiResponse.success(tasks, "In-progress tasks retrieved successfully"));
    }
}
