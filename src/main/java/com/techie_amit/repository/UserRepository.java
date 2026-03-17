package com.techie_amit.repository;

import com.techie_amit.entity.User;
import com.techie_amit.utility.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    // Find by username
    Optional<User> findByUsername(String username);
    
    // Find by email
    Optional<User> findByEmail(String email);
    
    // Check if username exists
    boolean existsByUsername(String username);
    
    // Check if email exists
    boolean existsByEmail(String email);
    
    // Find users by role
    List<User> findByRole(UserRole role);
    
    // Find users with their owned projects
    @Query("SELECT u FROM User u LEFT JOIN FETCH u.ownedProjects WHERE u.id = :id")
    Optional<User> findByIdWithProjects(@Param("id") Long id);
    
    // Find users with their assigned tasks
    @Query("SELECT u FROM User u LEFT JOIN FETCH u.assignedTasks WHERE u.id = :id")
    Optional<User> findByIdWithTasks(@Param("id") Long id);
    
    // Find users with their comments
    @Query("SELECT u FROM User u LEFT JOIN FETCH u.comments WHERE u.id = :id")
    Optional<User> findByIdWithComments(@Param("id") Long id);
    
    // Count tasks assigned to user
    @Query("SELECT COUNT(t) FROM Task t WHERE t.assignee.id = :userId")
    long countTasksByUserId(@Param("userId") Long userId);
    
    // Find users with statistics
    @Query("SELECT u, COUNT(t), COUNT(p) FROM User u " +
           "LEFT JOIN u.assignedTasks t LEFT JOIN u.ownedProjects p " +
           "WHERE u.role = :role GROUP BY u.id")
    List<Object[]> findUsersWithStatistics(@Param("role") UserRole role);
    
    // Search users by username or email
    @Query("SELECT u FROM User u WHERE " +
           "LOWER(u.username) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(u.email) LIKE LOWER(CONCAT('%', :searchTerm, '%'))")
    List<User> searchUsers(@Param("searchTerm") String searchTerm);
}
