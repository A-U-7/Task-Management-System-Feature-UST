package com.techie_amit.service;

import com.techie_amit.dto.UserDto;
import com.techie_amit.entity.User;
import com.techie_amit.utility.UserRole;

import java.util.List;
import java.util.Optional;

public interface UserService {
    
    // Basic CRUD operations
    UserDto createUser(UserDto userDto);
    Optional<UserDto> getUserById(Long id);
    List<UserDto> getAllUsers();
    UserDto updateUser(Long id, UserDto userDto);
    void deleteUser(Long id);
    
    // User-specific operations
    Optional<UserDto> getUserByUsername(String username);
    Optional<UserDto> getUserByEmail(String email);
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
    
    // Role-based operations
    List<UserDto> getUsersByRole(UserRole role);
    
    // Relationship operations
    Optional<UserDto> getUserWithProjects(Long id);
    Optional<UserDto> getUserWithTasks(Long id);
    Optional<UserDto> getUserWithComments(Long id);
    
    // Statistics
    long countTasksByUserId(Long userId);
    List<Object[]> getUsersWithStatistics(UserRole role);
    
    // Search operations
    List<UserDto> searchUsers(String searchTerm);
    
    // Advanced operations
    UserDto assignRole(Long userId, UserRole role);
    void deactivateUser(Long userId);
    List<UserDto> getActiveUsers();
}
