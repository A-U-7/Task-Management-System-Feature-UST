package com.techie_amit.controller;

import com.techie_amit.dto.ApiResponse;
import com.techie_amit.dto.UserDto;
import com.techie_amit.service.UserService;
import com.techie_amit.utility.UserRole;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {
    
    private final UserService userService;
    
    @PostMapping
    public ResponseEntity<ApiResponse<UserDto>> createUser(@Valid @RequestBody UserDto userDto) {
        log.info("Creating new user: {}", userDto.getUsername());
        UserDto createdUser = userService.createUser(userDto);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.created(createdUser, "User created successfully"));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<UserDto>> getUserById(@PathVariable Long id) {
        log.info("Fetching user with ID: {}", id);
        return userService.getUserById(id)
                .map(user -> ResponseEntity.ok(ApiResponse.success(user, "User retrieved successfully")))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<UserDto>>> getAllUsers() {
        log.info("Fetching all users");
        List<UserDto> users = userService.getAllUsers();
        return ResponseEntity.ok(ApiResponse.success(users, "All users retrieved successfully"));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<UserDto>> updateUser(@PathVariable Long id, @Valid @RequestBody UserDto userDto) {
        log.info("Updating user with ID: {}", id);
        UserDto updatedUser = userService.updateUser(id, userDto);
        return ResponseEntity.ok(ApiResponse.updated(updatedUser, "User updated successfully"));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteUser(@PathVariable Long id) {
        log.info("Deleting user with ID: {}", id);
        userService.deleteUser(id);
        return ResponseEntity.ok(ApiResponse.deleted("User deleted successfully"));
    }
    
    @GetMapping("/username/{username}")
    public ResponseEntity<ApiResponse<UserDto>> getUserByUsername(@PathVariable String username) {
        log.info("Fetching user by username: {}", username);
        return userService.getUserByUsername(username)
                .map(user -> ResponseEntity.ok(ApiResponse.success(user, "User retrieved successfully")))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/email/{email}")
    public ResponseEntity<ApiResponse<UserDto>> getUserByEmail(@PathVariable String email) {
        log.info("Fetching user by email: {}", email);
        return userService.getUserByEmail(email)
                .map(user -> ResponseEntity.ok(ApiResponse.success(user, "User retrieved successfully")))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/username/{username}/exists")
    public ResponseEntity<ApiResponse<Boolean>> existsByUsername(@PathVariable String username) {
        log.info("Checking if username exists: {}", username);
        boolean exists = userService.existsByUsername(username);
        return ResponseEntity.ok(ApiResponse.success(exists, "Username existence checked successfully"));
    }
    
    @GetMapping("/email/{email}/exists")
    public ResponseEntity<ApiResponse<Boolean>> existsByEmail(@PathVariable String email) {
        log.info("Checking if email exists: {}", email);
        boolean exists = userService.existsByEmail(email);
        return ResponseEntity.ok(ApiResponse.success(exists, "Email existence checked successfully"));
    }
    
    @GetMapping("/role/{role}")
    public ResponseEntity<ApiResponse<List<UserDto>>> getUsersByRole(@PathVariable UserRole role) {
        log.info("Fetching users with role: {}", role);
        List<UserDto> users = userService.getUsersByRole(role);
        return ResponseEntity.ok(ApiResponse.success(users, "Users retrieved successfully"));
    }
    
    @GetMapping("/{id}/with-projects")
    public ResponseEntity<ApiResponse<UserDto>> getUserWithProjects(@PathVariable Long id) {
        log.info("Fetching user with projects for ID: {}", id);
        return userService.getUserWithProjects(id)
                .map(user -> ResponseEntity.ok(ApiResponse.success(user, "User with projects retrieved successfully")))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/{id}/with-tasks")
    public ResponseEntity<ApiResponse<UserDto>> getUserWithTasks(@PathVariable Long id) {
        log.info("Fetching user with tasks for ID: {}", id);
        return userService.getUserWithTasks(id)
                .map(user -> ResponseEntity.ok(ApiResponse.success(user, "User with tasks retrieved successfully")))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/{id}/with-comments")
    public ResponseEntity<ApiResponse<UserDto>> getUserWithComments(@PathVariable Long id) {
        log.info("Fetching user with comments for ID: {}", id);
        return userService.getUserWithComments(id)
                .map(user -> ResponseEntity.ok(ApiResponse.success(user, "User with comments retrieved successfully")))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/{id}/task-count")
    public ResponseEntity<ApiResponse<Long>> countTasksByUserId(@PathVariable Long id) {
        log.info("Counting tasks for user ID: {}", id);
        long count = userService.countTasksByUserId(id);
        return ResponseEntity.ok(ApiResponse.success(count, "Task count retrieved successfully"));
    }
    
    @GetMapping("/statistics")
    public ResponseEntity<ApiResponse<List<Object[]>>> getUsersWithStatistics(
            @RequestParam(required = false) UserRole role) {
        log.info("Fetching user statistics for role: {}", role);
        List<Object[]> statistics = userService.getUsersWithStatistics(role);
        return ResponseEntity.ok(ApiResponse.success(statistics, "User statistics retrieved successfully"));
    }
    
    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<UserDto>>> searchUsers(@RequestParam String searchTerm) {
        log.info("Searching users with term: {}", searchTerm);
        List<UserDto> users = userService.searchUsers(searchTerm);
        return ResponseEntity.ok(ApiResponse.success(users, "Users retrieved successfully"));
    }
    
    @PutMapping("/{userId}/role")
    public ResponseEntity<ApiResponse<UserDto>> assignRole(@PathVariable Long userId, @RequestParam UserRole role) {
        log.info("Assigning role {} to user {}", role, userId);
        UserDto user = userService.assignRole(userId, role);
        return ResponseEntity.ok(ApiResponse.success(user, "Role assigned successfully"));
    }
    
    @PutMapping("/{userId}/deactivate")
    public ResponseEntity<ApiResponse<Void>> deactivateUser(@PathVariable Long userId) {
        log.info("Deactivating user with ID: {}", userId);
        userService.deactivateUser(userId);
        return ResponseEntity.ok(ApiResponse.success(null, "User deactivated successfully"));
    }
    
    @GetMapping("/active")
    public ResponseEntity<ApiResponse<List<UserDto>>> getActiveUsers() {
        log.info("Fetching active users");
        List<UserDto> users = userService.getActiveUsers();
        return ResponseEntity.ok(ApiResponse.success(users, "Active users retrieved successfully"));
    }
}
