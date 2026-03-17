package com.techie_amit.service.impl;

import com.techie_amit.dto.TaskDto;
import com.techie_amit.entity.Task;
import com.techie_amit.exception.ResourceNotFoundException;
import com.techie_amit.mapper.TaskMapper;
import com.techie_amit.repository.TaskRepository;
import com.techie_amit.service.TaskService;
import com.techie_amit.utility.Priority;
import com.techie_amit.utility.TaskStatus;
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
public class TaskServiceImpl implements TaskService {
    
    private final TaskRepository taskRepository;
    private final TaskMapper taskMapper;
    
    @Override
    public TaskDto createTask(TaskDto taskDto) {
        log.info("Creating new task: {}", taskDto.getTitle());
        Task task = taskMapper.toEntity(taskDto);
        Task savedTask = taskRepository.save(task);
        return taskMapper.toDto(savedTask);
    }
    
    @Override
    @Transactional(readOnly = true)
    public Optional<TaskDto> getTaskById(Long id) {
        log.debug("Fetching task with ID: {}", id);
        return taskRepository.findById(id)
                .map(taskMapper::toDto);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TaskDto> getAllTasks() {
        log.debug("Fetching all tasks");
        List<Task> tasks = taskRepository.findAll();
        return taskMapper.toDtoList(tasks);
    }
    
    @Override
    public TaskDto updateTask(Long id, TaskDto taskDto) {
        log.info("Updating task with ID: {}", id);
        Task existingTask = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task", id));
        
        // Update fields
        existingTask.setTitle(taskDto.getTitle());
        existingTask.setDescription(taskDto.getDescription());
        existingTask.setStatus(taskDto.getStatus());
        existingTask.setPriority(taskDto.getPriority());
        existingTask.setAssigneeId(taskDto.getAssigneeId());
        existingTask.setProjectId(taskDto.getProjectId());
        existingTask.setDueDate(taskDto.getDueDate());
        
        Task updatedTask = taskRepository.save(existingTask);
        return taskMapper.toDto(updatedTask);
    }
    
    @Override
    public void deleteTask(Long id) {
        log.info("Deleting task with ID: {}", id);
        if (!taskRepository.existsById(id)) {
            throw new ResourceNotFoundException("Task", id);
        }
        taskRepository.deleteById(id);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TaskDto> getTasksByProject(Long projectId) {
        log.debug("Fetching tasks by project ID: {}", projectId);
        List<Task> tasks = taskRepository.findByProjectId(projectId);
        return taskMapper.toDtoList(tasks);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TaskDto> getTasksByAssignee(Long assigneeId) {
        log.debug("Fetching tasks by assignee ID: {}", assigneeId);
        List<Task> tasks = taskRepository.findByAssigneeId(assigneeId);
        return taskMapper.toDtoList(tasks);
    }
    
    @Override
    @Transactional(readOnly = true)
    public Optional<TaskDto> getTaskWithRelationships(Long id) {
        log.debug("Fetching task with relationships for ID: {}", id);
        return taskRepository.findByIdWithRelationships(id)
                .map(taskMapper::toDto);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TaskDto> getTasksWithRelationships() {
        log.debug("Fetching all tasks with relationships");
        List<Task> tasks = taskRepository.findAllWithRelationships();
        return taskMapper.toDtoList(tasks);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TaskDto> getTasksByStatus(TaskStatus status) {
        log.debug("Fetching tasks by status: {}", status);
        List<Task> tasks = taskRepository.findByStatus(status);
        return taskMapper.toDtoList(tasks);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TaskDto> getTasksByPriority(Priority priority) {
        log.debug("Fetching tasks by priority: {}", priority);
        List<Task> tasks = taskRepository.findByPriority(priority);
        return taskMapper.toDtoList(tasks);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TaskDto> getTasksByProjectAndStatus(Long projectId, TaskStatus status) {
        log.debug("Fetching tasks by project {} and status: {}", projectId, status);
        List<Task> tasks = taskRepository.findByProjectIdAndStatus(projectId, status);
        return taskMapper.toDtoList(tasks);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TaskDto> getOverdueTasks() {
        log.debug("Fetching overdue tasks");
        List<Task> tasks = taskRepository.findOverdueTasks(LocalDateTime.now());
        return taskMapper.toDtoList(tasks);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TaskDto> getTasksDueSoon(LocalDateTime start, LocalDateTime end) {
        log.debug("Fetching tasks due between {} and {}", start, end);
        List<Task> tasks = taskRepository.findTasksDueSoon(start, end);
        return taskMapper.toDtoList(tasks);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TaskDto> searchTasks(TaskStatus status, Priority priority, Long assigneeId, Long projectId) {
        log.debug("Searching tasks with filters - status: {}, priority: {}, assignee: {}, project: {}", 
                 status, priority, assigneeId, projectId);
        var tasks = taskRepository.searchTasks(status, priority, assigneeId, projectId, null);
        return tasks.stream()
                .map(taskMapper::toDto)
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TaskDto> searchTasks(String searchTerm) {
        log.debug("Searching tasks with term: {}", searchTerm);
        List<Task> tasks = taskRepository.searchTasks(searchTerm);
        return taskMapper.toDtoList(tasks);
    }
    
    @Override
    @Transactional(readOnly = true)
    public long countTasksByProject(Long projectId) {
        log.debug("Counting tasks for project ID: {}", projectId);
        return taskRepository.countByProjectId(projectId);
    }
    
    @Override
    @Transactional(readOnly = true)
    public long countTasksByAssignee(Long assigneeId) {
        log.debug("Counting tasks for assignee ID: {}", assigneeId);
        return taskRepository.countByAssigneeId(assigneeId);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<Object[]> getTaskStatisticsByProject() {
        log.debug("Fetching task statistics by project");
        return taskRepository.getTaskStatisticsByProject();
    }
    
    @Override
    public TaskDto assignTask(Long taskId, Long assigneeId) {
        log.info("Assigning task {} to user {}", taskId, assigneeId);
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found with ID: " + taskId));
        task.setAssigneeId(assigneeId);
        Task updatedTask = taskRepository.save(task);
        return taskMapper.toDto(updatedTask);
    }
    
    @Override
    public TaskDto updateTaskStatus(Long taskId, TaskStatus status) {
        log.info("Updating status of task {} to {}", taskId, status);
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found with ID: " + taskId));
        task.setStatus(status);
        Task updatedTask = taskRepository.save(task);
        return taskMapper.toDto(updatedTask);
    }
    
    @Override
    public TaskDto updateTaskPriority(Long taskId, Priority priority) {
        log.info("Updating priority of task {} to {}", taskId, priority);
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found with ID: " + taskId));
        task.setPriority(priority);
        Task updatedTask = taskRepository.save(task);
        return taskMapper.toDto(updatedTask);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TaskDto> getTasksByProjectWithAssignee(Long projectId) {
        log.debug("Fetching tasks by project {} with assignee", projectId);
        List<Task> tasks = taskRepository.findByProjectWithAssignee(projectId);
        return taskMapper.toDtoList(tasks);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TaskDto> getCompletedTasks() {
        log.debug("Fetching completed tasks");
        return getTasksByStatus(TaskStatus.DONE);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TaskDto> getPendingTasks() {
        log.debug("Fetching pending tasks");
        return getTasksByStatus(TaskStatus.TODO);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TaskDto> getInProgressTasks() {
        log.debug("Fetching in-progress tasks");
        return getTasksByStatus(TaskStatus.IN_PROGRESS);
    }
}
