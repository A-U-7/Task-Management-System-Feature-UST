package com.techie_amit.repository;

import com.techie_amit.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {
    
    // Find projects by owner
    List<Project> findByOwnerId(Long ownerId);
    
    // Find projects by owner with tasks
    @Query("SELECT p FROM Project p LEFT JOIN FETCH p.tasks WHERE p.owner.id = :ownerId")
    List<Project> findByOwnerIdWithTasks(@Param("ownerId") Long ownerId);
    
    // Find project by ID with owner and tasks
    @Query("SELECT p FROM Project p LEFT JOIN FETCH p.owner LEFT JOIN FETCH p.tasks WHERE p.id = :id")
    Optional<Project> findByIdWithOwnerAndTasks(@Param("id") Long id);
    
    // Find projects by name (case-insensitive)
    List<Project> findByNameContainingIgnoreCase(String name);
    
    // Count projects by owner
    @Query("SELECT COUNT(p) FROM Project p WHERE p.owner.id = :ownerId")
    long countByOwnerId(@Param("ownerId") Long ownerId);
    
    // Find projects created after date
    List<Project> findByCreatedAtAfter(LocalDateTime date);
    
    // Find projects updated after date
    List<Project> findByUpdatedAtAfter(LocalDateTime date);
    
    // Search projects by name or description
    @Query("SELECT p FROM Project p WHERE " +
           "LOWER(p.name) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(p.description) LIKE LOWER(CONCAT('%', :searchTerm, '%'))")
    List<Project> searchProjects(@Param("searchTerm") String searchTerm);
    
    // Find projects with task count
    @Query("SELECT p, COUNT(t) FROM Project p LEFT JOIN p.tasks t GROUP BY p.id")
    List<Object[]> findProjectsWithTaskCount();
    
    // Find projects by owner and status (based on tasks)
    @Query("SELECT p FROM Project p JOIN p.tasks t WHERE p.owner.id = :ownerId AND t.status = :status")
    List<Project> findByOwnerIdAndTaskStatus(@Param("ownerId") Long ownerId, @Param("status") String status);
}
