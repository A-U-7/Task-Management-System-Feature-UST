package com.techie_amit.service;

import com.techie_amit.dto.ProjectDto;
import com.techie_amit.entity.Project;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface ProjectService {
    
    // Basic CRUD operations
    ProjectDto createProject(ProjectDto projectDto);
    Optional<ProjectDto> getProjectById(Long id);
    List<ProjectDto> getAllProjects();
    ProjectDto updateProject(Long id, ProjectDto projectDto);
    void deleteProject(Long id);
    
    // Project-specific operations
    List<ProjectDto> getProjectsByOwner(Long ownerId);
    Optional<ProjectDto> getProjectWithOwnerAndTasks(Long id);
    
    // Search operations
    List<ProjectDto> searchProjects(String searchTerm);
    List<ProjectDto> getProjectsByNameContaining(String name);
    
    // Date-based operations
    List<ProjectDto> getProjectsCreatedAfter(LocalDateTime date);
    List<ProjectDto> getProjectsUpdatedAfter(LocalDateTime date);
    
    // Statistics and analytics
    long countProjectsByOwner(Long ownerId);
    List<Object[]> getProjectsWithTaskCount();
    
    // Advanced operations
    ProjectDto assignOwner(Long projectId, Long ownerId);
    List<ProjectDto> getProjectsByOwnerAndTaskStatus(Long ownerId, String taskStatus);
    
    // Project management operations
    void archiveProject(Long projectId);
    List<ProjectDto> getActiveProjects();
    List<ProjectDto> getArchivedProjects();
}
