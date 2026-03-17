package com.techie_amit.service.impl;

import com.techie_amit.dto.UserDto;
import com.techie_amit.entity.User;
import com.techie_amit.exception.ResourceNotFoundException;
import com.techie_amit.mapper.UserMapper;
import com.techie_amit.repository.UserRepository;
import com.techie_amit.service.UserService;
import com.techie_amit.utility.UserRole;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class UserServiceImpl implements UserService {
    
    private final UserRepository userRepository;
    private final UserMapper userMapper;
    
    @Override
    public UserDto createUser(UserDto userDto) {
        log.info("Creating new user: {}", userDto.getUsername());
        User user = userMapper.toEntity(userDto);
        User savedUser = userRepository.save(user);
        return userMapper.toDto(savedUser);
    }
    
    @Override
    @Transactional(readOnly = true)
    public Optional<UserDto> getUserById(Long id) {
        log.debug("Fetching user with ID: {}", id);
        return userRepository.findById(id)
                .map(userMapper::toDto);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<UserDto> getAllUsers() {
        log.debug("Fetching all users");
        List<User> users = userRepository.findAll();
        return userMapper.toDtoList(users);
    }
    
    @Override
    public UserDto updateUser(Long id, UserDto userDto) {
        log.info("Updating user with ID: {}", id);
        User existingUser = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", id));
        
        // Update fields
        existingUser.setUsername(userDto.getUsername());
        existingUser.setEmail(userDto.getEmail());
        existingUser.setRole(userDto.getRole());
        
        User updatedUser = userRepository.save(existingUser);
        return userMapper.toDto(updatedUser);
    }
    
    @Override
    public void deleteUser(Long id) {
        log.info("Deleting user with ID: {}", id);
        if (!userRepository.existsById(id)) {
            throw new ResourceNotFoundException("User", id);
        }
        userRepository.deleteById(id);
    }
    
    @Override
    @Transactional(readOnly = true)
    public Optional<UserDto> getUserByUsername(String username) {
        log.debug("Fetching user by username: {}", username);
        return userRepository.findByUsername(username)
                .map(userMapper::toDto);
    }
    
    @Override
    @Transactional(readOnly = true)
    public Optional<UserDto> getUserByEmail(String email) {
        log.debug("Fetching user by email: {}", email);
        return userRepository.findByEmail(email)
                .map(userMapper::toDto);
    }
    
    @Override
    @Transactional(readOnly = true)
    public boolean existsByUsername(String username) {
        log.debug("Checking if username exists: {}", username);
        return userRepository.existsByUsername(username);
    }
    
    @Override
    @Transactional(readOnly = true)
    public boolean existsByEmail(String email) {
        log.debug("Checking if email exists: {}", email);
        return userRepository.existsByEmail(email);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<UserDto> getUsersByRole(UserRole role) {
        log.debug("Fetching users by role: {}", role);
        List<User> users = userRepository.findByRole(role);
        return userMapper.toDtoList(users);
    }
    
    @Override
    @Transactional(readOnly = true)
    public Optional<UserDto> getUserWithProjects(Long id) {
        log.debug("Fetching user with projects for ID: {}", id);
        return userRepository.findByIdWithProjects(id)
                .map(userMapper::toDto);
    }
    
    @Override
    @Transactional(readOnly = true)
    public Optional<UserDto> getUserWithTasks(Long id) {
        log.debug("Fetching user with tasks for ID: {}", id);
        return userRepository.findByIdWithTasks(id)
                .map(userMapper::toDto);
    }
    
    @Override
    @Transactional(readOnly = true)
    public Optional<UserDto> getUserWithComments(Long id) {
        log.debug("Fetching user with comments for ID: {}", id);
        return userRepository.findById(id)
                .map(userMapper::toDto);
    }
    
    @Override
    @Transactional(readOnly = true)
    public long countTasksByUserId(Long userId) {
        log.debug("Counting tasks for user ID: {}", userId);
        return userRepository.countTasksByUserId(userId);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<Object[]> getUsersWithStatistics(UserRole role) {
        log.debug("Fetching users with statistics for role: {}", role);
        return userRepository.findUsersWithStatistics(role);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<UserDto> searchUsers(String searchTerm) {
        log.debug("Searching users with term: {}", searchTerm);
        List<User> users = userRepository.searchUsers(searchTerm);
        return userMapper.toDtoList(users);
    }
    
    @Override
    public UserDto assignRole(Long userId, UserRole role) {
        log.info("Assigning role {} to user ID: {}", role, userId);
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with ID: " + userId));
        user.setRole(role);
        User updatedUser = userRepository.save(user);
        return userMapper.toDto(updatedUser);
    }
    
    @Override
    public void deactivateUser(Long userId) {
        log.info("Deactivating user with ID: {}", userId);
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with ID: " + userId));
        // Implementation depends on your User entity structure
        // user.setActive(false); // Assuming you add an active field
        userRepository.save(user);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<UserDto> getActiveUsers() {
        log.debug("Fetching active users");
        // Implementation depends on your User entity structure
        List<User> users = userRepository.findAll(); // .stream().filter(User::isActive).collect(Collectors.toList());
        return userMapper.toDtoList(users);
    }
}
