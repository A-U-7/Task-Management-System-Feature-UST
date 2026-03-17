package com.techie_amit.service.impl;

import com.techie_amit.dto.ProjectDto;
import com.techie_amit.entity.Project;
import com.techie_amit.exception.ResourceNotFoundException;
import com.techie_amit.mapper.ProjectMapper;
import com.techie_amit.repository.ProjectRepository;
import com.techie_amit.service.ProjectService;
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
public class ProjectServiceImpl implements ProjectService {
    
    private final ProjectRepository projectRepository;
    private final ProjectMapper projectMapper;
    
    @Override
    public ProjectDto createProject(ProjectDto projectDto) {
        log.info("Creating new project: {}", projectDto.getName());
        Project project = projectMapper.toEntity(projectDto);
        Project savedProject = projectRepository.save(project);
        return projectMapper.toDto(savedProject);
    }
    
    @Override
    @Transactional(readOnly = true)
    public Optional<ProjectDto> getProjectById(Long id) {
        log.debug("Fetching project with ID: {}", id);
        return projectRepository.findById(id)
                .map(projectMapper::toDto);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<ProjectDto> getAllProjects() {
        log.debug("Fetching all projects");
        List<Project> projects = projectRepository.findAll();
        return projectMapper.toDtoList(projects);
    }
    
    @Override
    public ProjectDto updateProject(Long id, ProjectDto projectDto) {
        log.info("Updating project with ID: {}", id);
        Project existingProject = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project", id));
        
        // Update fields
        existingProject.setName(projectDto.getName());
        existingProject.setDescription(projectDto.getDescription());
        existingProject.setOwnerId(projectDto.getOwnerId());
        
        Project updatedProject = projectRepository.save(existingProject);
        return projectMapper.toDto(updatedProject);
    }
    
    @Override
    public void deleteProject(Long id) {
        log.info("Deleting project with ID: {}", id);
        if (!projectRepository.existsById(id)) {
            throw new ResourceNotFoundException("Project", id);
        }
        projectRepository.deleteById(id);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<ProjectDto> getProjectsByOwner(Long ownerId) {
        log.debug("Fetching projects by owner ID: {}", ownerId);
        List<Project> projects = projectRepository.findByOwnerId(ownerId);
        return projectMapper.toDtoList(projects);
    }
    
    @Override
    @Transactional(readOnly = true)
    public Optional<ProjectDto> getProjectWithOwnerAndTasks(Long id) {
        log.debug("Fetching project with owner and tasks for ID: {}", id);
        return projectRepository.findByIdWithOwnerAndTasks(id)
                .map(projectMapper::toDto);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<ProjectDto> searchProjects(String searchTerm) {
        log.debug("Searching projects with term: {}", searchTerm);
        List<Project> projects = projectRepository.searchProjects(searchTerm);
        return projectMapper.toDtoList(projects);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<ProjectDto> getProjectsByNameContaining(String name) {
        log.debug("Fetching projects containing name: {}", name);
        List<Project> projects = projectRepository.findByNameContainingIgnoreCase(name);
        return projectMapper.toDtoList(projects);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<ProjectDto> getProjectsCreatedAfter(LocalDateTime date) {
        log.debug("Fetching projects created after: {}", date);
        List<Project> projects = projectRepository.findByCreatedAtAfter(date);
        return projectMapper.toDtoList(projects);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<ProjectDto> getProjectsUpdatedAfter(LocalDateTime date) {
        log.debug("Fetching projects updated after: {}", date);
        List<Project> projects = projectRepository.findByUpdatedAtAfter(date);
        return projectMapper.toDtoList(projects);
    }
    
    @Override
    @Transactional(readOnly = true)
    public long countProjectsByOwner(Long ownerId) {
        log.debug("Counting projects for owner ID: {}", ownerId);
        return projectRepository.countByOwnerId(ownerId);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<Object[]> getProjectsWithTaskCount() {
        log.debug("Fetching projects with task count");
        return projectRepository.findProjectsWithTaskCount();
    }
    
    @Override
    public ProjectDto assignOwner(Long projectId, Long ownerId) {
        log.info("Assigning owner {} to project ID: {}", ownerId, projectId);
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found with ID: " + projectId));
        project.setOwnerId(ownerId);
        Project updatedProject = projectRepository.save(project);
        return projectMapper.toDto(updatedProject);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<ProjectDto> getProjectsByOwnerAndTaskStatus(Long ownerId, String taskStatus) {
        log.debug("Fetching projects by owner {} and task status: {}", ownerId, taskStatus);
        List<Project> projects = projectRepository.findByOwnerIdAndTaskStatus(ownerId, taskStatus);
        return projectMapper.toDtoList(projects);
    }
    
    @Override
    public void archiveProject(Long projectId) {
        log.info("Archiving project with ID: {}", projectId);
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found with ID: " + projectId));
        // Implementation depends on your Project entity structure
        // project.setArchived(true); // Assuming you add an archived field
        projectRepository.save(project);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<ProjectDto> getActiveProjects() {
        log.debug("Fetching active projects");
        // Implementation depends on your Project entity structure
        List<Project> projects = projectRepository.findAll(); // .stream().filter(p -> !p.isArchived()).collect(Collectors.toList());
        return projectMapper.toDtoList(projects);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<ProjectDto> getArchivedProjects() {
        log.debug("Fetching archived projects");
        // Implementation depends on your Project entity structure
        List<Project> projects = projectRepository.findAll(); // .stream().filter(Project::isArchived).collect(Collectors.toList());
        return projectMapper.toDtoList(projects);
    }
}
