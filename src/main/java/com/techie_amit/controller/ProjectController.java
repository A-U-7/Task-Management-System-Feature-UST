package com.techie_amit.controller;

import com.techie_amit.dto.ApiResponse;
import com.techie_amit.dto.ProjectDto;
import com.techie_amit.service.ProjectService;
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
@RequestMapping("/api/projects")
@RequiredArgsConstructor
public class ProjectController {
    
    private final ProjectService projectService;
    
    @PostMapping
    public ResponseEntity<ApiResponse<ProjectDto>> createProject(@Valid @RequestBody ProjectDto projectDto) {
        log.info("Creating new project: {}", projectDto.getName());
        ProjectDto createdProject = projectService.createProject(projectDto);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.created(createdProject, "Project created successfully"));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ProjectDto>> getProjectById(@PathVariable Long id) {
        log.info("Fetching project with ID: {}", id);
        return projectService.getProjectById(id)
                .map(project -> ResponseEntity.ok(ApiResponse.success(project, "Project retrieved successfully")))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<ProjectDto>>> getAllProjects() {
        log.info("Fetching all projects");
        List<ProjectDto> projects = projectService.getAllProjects();
        return ResponseEntity.ok(ApiResponse.success(projects, "All projects retrieved successfully"));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ProjectDto>> updateProject(@PathVariable Long id, @Valid @RequestBody ProjectDto projectDto) {
        log.info("Updating project with ID: {}", id);
        ProjectDto updatedProject = projectService.updateProject(id, projectDto);
        return ResponseEntity.ok(ApiResponse.updated(updatedProject, "Project updated successfully"));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteProject(@PathVariable Long id) {
        log.info("Deleting project with ID: {}", id);
        projectService.deleteProject(id);
        return ResponseEntity.ok(ApiResponse.deleted("Project deleted successfully"));
    }
    
    @GetMapping("/owner/{ownerId}")
    public ResponseEntity<ApiResponse<List<ProjectDto>>> getProjectsByOwner(@PathVariable Long ownerId) {
        log.info("Fetching projects for owner ID: {}", ownerId);
        List<ProjectDto> projects = projectService.getProjectsByOwner(ownerId);
        return ResponseEntity.ok(ApiResponse.success(projects, "Projects retrieved successfully"));
    }
    
    @GetMapping("/{id}/with-owner-and-tasks")
    public ResponseEntity<ApiResponse<ProjectDto>> getProjectWithOwnerAndTasks(@PathVariable Long id) {
        log.info("Fetching project with owner and tasks for ID: {}", id);
        return projectService.getProjectWithOwnerAndTasks(id)
                .map(project -> ResponseEntity.ok(ApiResponse.success(project, "Project with owner and tasks retrieved successfully")))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<ProjectDto>>> searchProjects(@RequestParam String searchTerm) {
        log.info("Searching projects with term: {}", searchTerm);
        List<ProjectDto> projects = projectService.searchProjects(searchTerm);
        return ResponseEntity.ok(ApiResponse.success(projects, "Projects retrieved successfully"));
    }
    
    @GetMapping("/name/{name}")
    public ResponseEntity<ApiResponse<List<ProjectDto>>> getProjectsByNameContaining(@PathVariable String name) {
        log.info("Fetching projects containing name: {}", name);
        List<ProjectDto> projects = projectService.getProjectsByNameContaining(name);
        return ResponseEntity.ok(ApiResponse.success(projects, "Projects retrieved successfully"));
    }
    
    @GetMapping("/created-after")
    public ResponseEntity<ApiResponse<List<ProjectDto>>> getProjectsCreatedAfter(@RequestParam LocalDateTime date) {
        log.info("Fetching projects created after: {}", date);
        List<ProjectDto> projects = projectService.getProjectsCreatedAfter(date);
        return ResponseEntity.ok(ApiResponse.success(projects, "Projects retrieved successfully"));
    }
    
    @GetMapping("/updated-after")
    public ResponseEntity<ApiResponse<List<ProjectDto>>> getProjectsUpdatedAfter(@RequestParam LocalDateTime date) {
        log.info("Fetching projects updated after: {}", date);
        List<ProjectDto> projects = projectService.getProjectsUpdatedAfter(date);
        return ResponseEntity.ok(ApiResponse.success(projects, "Projects retrieved successfully"));
    }
    
    @GetMapping("/owner/{ownerId}/count")
    public ResponseEntity<ApiResponse<Long>> countProjectsByOwner(@PathVariable Long ownerId) {
        log.info("Counting projects for owner ID: {}", ownerId);
        long count = projectService.countProjectsByOwner(ownerId);
        return ResponseEntity.ok(ApiResponse.success(count, "Project count retrieved successfully"));
    }
    
    @GetMapping("/with-task-count")
    public ResponseEntity<ApiResponse<List<Object[]>>> getProjectsWithTaskCount() {
        log.info("Fetching projects with task count");
        List<Object[]> projects = projectService.getProjectsWithTaskCount();
        return ResponseEntity.ok(ApiResponse.success(projects, "Projects with task count retrieved successfully"));
    }
    
    @PutMapping("/{projectId}/owner")
    public ResponseEntity<ApiResponse<ProjectDto>> assignOwner(@PathVariable Long projectId, @RequestParam Long ownerId) {
        log.info("Assigning owner {} to project {}", ownerId, projectId);
        ProjectDto project = projectService.assignOwner(projectId, ownerId);
        return ResponseEntity.ok(ApiResponse.success(project, "Owner assigned successfully"));
    }
    
    @GetMapping("/owner/{ownerId}/task-status/{taskStatus}")
    public ResponseEntity<ApiResponse<List<ProjectDto>>> getProjectsByOwnerAndTaskStatus(
            @PathVariable Long ownerId, @PathVariable String taskStatus) {
        log.info("Fetching projects for owner {} with task status {}", ownerId, taskStatus);
        List<ProjectDto> projects = projectService.getProjectsByOwnerAndTaskStatus(ownerId, taskStatus);
        return ResponseEntity.ok(ApiResponse.success(projects, "Projects retrieved successfully"));
    }
    
    @PutMapping("/{projectId}/archive")
    public ResponseEntity<ApiResponse<Void>> archiveProject(@PathVariable Long projectId) {
        log.info("Archiving project with ID: {}", projectId);
        projectService.archiveProject(projectId);
        return ResponseEntity.ok(ApiResponse.success(null, "Project archived successfully"));
    }
    
    @GetMapping("/active")
    public ResponseEntity<ApiResponse<List<ProjectDto>>> getActiveProjects() {
        log.info("Fetching active projects");
        List<ProjectDto> projects = projectService.getActiveProjects();
        return ResponseEntity.ok(ApiResponse.success(projects, "Active projects retrieved successfully"));
    }
    
    @GetMapping("/archived")
    public ResponseEntity<ApiResponse<List<ProjectDto>>> getArchivedProjects() {
        log.info("Fetching archived projects");
        List<ProjectDto> projects = projectService.getArchivedProjects();
        return ResponseEntity.ok(ApiResponse.success(projects, "Archived projects retrieved successfully"));
    }
}
