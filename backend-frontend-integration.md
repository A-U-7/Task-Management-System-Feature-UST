# Backend-Frontend Integration Guide

## Overview

This document provides a comprehensive guide to the backend-frontend integration in the Task Management System. It explains how the Java 21 Spring Boot backend and React TypeScript frontend communicate with each other, including API endpoints, data flow, and configuration details.

## Architecture Overview

### Backend (Java 21 + Spring Boot)
- **Framework**: Spring Boot 3.x with Java 21
- **Port**: 5555
- **Base URL**: `http://localhost:5555`
- **API Prefix**: `/api`
- **Database**: H2 in-memory database
- **Architecture**: Layered architecture with Controller → Service → Repository → Entity

#### Key Backend Files
- **Main Application**: `src/main/java/com/techie_amit/TaskManagementSystemFeatureUstApplication.java`
- **Configuration**: `src/main/resources/application.properties`
- **Controllers**: 
  - `src/main/java/com/techie_amit/controller/UserController.java`
  - `src/main/java/com/techie_amit/controller/TaskController.java`
  - `src/main/java/com/techie_amit/controller/ProjectController.java`
  - `src/main/java/com/techie_amit/controller/CommentController.java`
- **Services**: `src/main/java/com/techie_amit/service/` directory
- **Repositories**: `src/main/java/com/techie_amit/repository/` directory
- **Entities**: `src/main/java/com/techie_amit/entity/` directory
- **DTOs**: `src/main/java/com/techie_amit/dto/` directory

### Frontend (React + TypeScript)
- **Framework**: React 18 with TypeScript
- **Port**: 3000 (development)
- **Base URL**: `http://localhost:3000`
- **Build Tool**: Webpack
- **UI Library**: Ant Design
- **State Management**: React Query (TanStack Query)

#### Key Frontend Files
- **Main Application**: `src/main/frontend/src/App.tsx`
- **Package Configuration**: `src/main/frontend/package.json`
- **Webpack Configuration**: `src/main/frontend/webpack.config.js`
- **TypeScript Config**: `src/main/frontend/tsconfig.json`
- **HTML Template**: `src/main/frontend/public/index.html`
- **API Service**: Integrated within `App.tsx` (lines 23-269)
- **Components**: Dashboard, Users, Projects, Tasks, Comments (all in `App.tsx`)

## API Integration Details

### Frontend API Configuration

The frontend uses a proxy configuration to communicate with the backend:

**File**: `src/main/frontend/webpack.config.js` (lines 53-60)
```javascript
// webpack.config.js - Proxy Configuration
proxy: {
  '/api': {
    target: 'http://localhost:5555',  // Backend URI
    changeOrigin: true,
    secure: false,
    logLevel: 'debug',
  },
},
```

**File**: `src/main/frontend/src/App.tsx` (line 24)
```typescript
// App.tsx - API Base URL
const API_BASE_URL = '/api'; // Uses webpack proxy
```

### Backend API Endpoints

#### Users API (`/api/users`)
**File**: `src/main/java/com/techie_amit/controller/UserController.java`
- **GET** `/api/users` - Get all users (line 40-45)
- **POST** `/api/users` - Create new user (line 24-30)
- **GET** `/api/users/{id}` - Get user by ID (line 32-38)
- **PUT** `/api/users/{id}` - Update user (line 47-52)
- **DELETE** `/api/users/{id}` - Delete user (line 54-59)

#### Projects API (`/api/projects`)
**File**: `src/main/java/com/techie_amit/controller/ProjectController.java`
- **GET** `/api/projects` - Get all projects
- **POST** `/api/projects` - Create new project
- **GET** `/api/projects/{id}` - Get project by ID
- **PUT** `/api/projects/{id}` - Update project
- **DELETE** `/api/projects/{id}` - Delete project

#### Tasks API (`/api/tasks`)
**File**: `src/main/java/com/techie_amit/controller/TaskController.java`
- **GET** `/api/tasks` - Get all tasks (line 42-47)
- **POST** `/api/tasks` - Create new task (line 26-32)
- **GET** `/api/tasks/{id}` - Get task by ID (line 34-40)
- **PUT** `/api/tasks/{id}` - Update task (line 49-54)
- **DELETE** `/api/tasks/{id}` - Delete task (line 56-61)

#### Comments API (`/api/comments`)
**File**: `src/main/java/com/techie_amit/controller/CommentController.java`
- **GET** `/api/comments` - Get all comments
- **POST** `/api/comments` - Create new comment
- **GET** `/api/comments/{id}` - Get comment by ID
- **PUT** `/api/comments/{id}` - Update comment
- **DELETE** `/api/comments/{id}` - Delete comment

## Data Flow Architecture

### Request Flow
1. **Frontend**: React component makes API call using `fetch()` or React Query
2. **Proxy**: Webpack dev server proxies `/api/*` requests to `http://localhost:5555`
3. **Backend**: Spring Boot controller receives request
4. **Service Layer**: Business logic processing
5. **Repository Layer**: Database operations
6. **Response**: Data flows back through the same path

### Frontend API Service Implementation

**File**: `src/main/frontend/src/App.tsx` (lines 23-269)
```typescript
// API Service with Full CRUD
const api = {
  // Users CRUD
  getUsers: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/users`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const result = await response.json();
      return result.success ? result.data : [];
    } catch (error) {
      console.error('Error fetching users:', error);
      return [];
    }
  },
  
  createUser: async (userData: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      const result = await response.json();
      return result.success ? result.data : null;
    } catch (error) {
      console.error('Error creating user:', error);
      return null;
    }
  },
  // ... similar methods for all CRUD operations (lines 58-269)
};
```

### Backend Controller Implementation

**File**: `src/main/java/com/techie_amit/controller/UserController.java`
```java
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
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<UserDto>>> getAllUsers() {
        log.info("Fetching all users");
        List<UserDto> users = userService.getAllUsers();
        return ResponseEntity.ok(ApiResponse.success(users, "All users retrieved successfully"));
    }
    // ... similar methods for all CRUD operations (lines 32-163)
}
```

## Response Format Standardization

### Backend Response Format
All backend responses follow a consistent `ApiResponse` format:

```json
{
  "success": true,
  "data": [...], // Actual data
  "message": "Operation completed successfully",
  "timestamp": "2024-01-01T12:00:00Z"
}
```

### Frontend Response Handling
```typescript
// Frontend expects this format and extracts data accordingly
if (result.success && result.data) {
  console.log('Data loaded successfully:', result.data);
  return result.data;
} else {
  console.warn('Unexpected response format:', result);
  return [];
}
```

## Real-time Data Synchronization

### React Query Configuration

**File**: `src/main/frontend/src/App.tsx` (lines 271-284)
```typescript
// Create Query Client with auto-refresh
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
      staleTime: 2 * 1000, // 2 seconds - data considered stale after 2 seconds
      refetchInterval: 5 * 1000, // Auto-refresh every 5 seconds
    },
    mutations: {
      retry: 1,
    },
  },
});
```

### Auto-refresh Mechanism
- **Dashboard Component**: `src/main/frontend/src/App.tsx` (lines 286-463)
- **Manual Refresh**: Users can click refresh button for immediate sync
- **Mutation Updates**: Data automatically refetches after CRUD operations

## CORS Configuration

### Backend CORS Setup
The backend is configured to allow cross-origin requests from the frontend:

```java
// In application.properties or via @CrossOrigin annotations
@CrossOrigin(origins = "http://localhost:3000", allowedHeaders = "*")
```

### Frontend Proxy Benefits
- **No CORS Issues**: Proxy handles cross-origin requests
- **Development Friendly**: Seamless local development
- **Production Ready**: Easy to configure for production

## Error Handling

### Frontend Error Handling

**File**: `src/main/frontend/src/App.tsx` - Example from Users component (lines 472-513)
```typescript
const { data: users = [], isLoading, error } = useQuery({
  queryKey: ['users'],
  queryFn: api.getUsers,
  onError: (error) => {
    message.error('Failed to load users');
    console.error('Query error:', error);
  },
});

const createUserMutation = useMutation({
  mutationFn: api.createUser,
  onSuccess: () => {
    message.success('User created successfully!');
    setIsModalVisible(false);
    form.resetFields();
    queryClient.invalidateQueries({ queryKey: ['users'] });
  },
  onError: () => {
    message.error('Failed to create user');
  },
});
```

### Backend Error Handling

**File**: `src/main/java/com/techie_amit/exception/GlobalExceptionHandler.java`
```java
@RestControllerAdvice
public class GlobalExceptionHandler {
    
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiResponse<Void>> handleResourceNotFound(ResourceNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(ApiResponse.error(ex.getMessage()));
    }
    
    @ExceptionHandler(ValidationException.class)
    public ResponseEntity<ApiResponse<Void>> handleValidationException(ValidationException ex) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(ApiResponse.error(ex.getMessage()));
    }
}
```

## Development Workflow

### Starting the Application

1. **Start Backend**:
   ```bash
   cd D:\AMIT_SB_LATEST_PROJECT\Task-Management-System-Feature-UST
   mvn spring-boot:run
   ```
   - **Main Class**: `src/main/java/com/techie_amit/TaskManagementSystemFeatureUstApplication.java`
   - **Configuration**: `src/main/resources/application.properties`
   - Backend runs on `http://localhost:5555`
   - H2 Console available at `http://localhost:5555/h2-console`

2. **Start Frontend**:
   ```bash
   cd src\main\frontend
   npm start
   ```
   - **Entry Point**: `src/main/frontend/src/App.tsx`
   - **Webpack Config**: `src/main/frontend/webpack.config.js`
   - **Package Config**: `src/main/frontend/package.json`
   - Frontend runs on `http://localhost:3000`
   - Automatically opens browser
   - Proxies API calls to backend

### Testing Integration

1. **Postman Testing**:
   - **Import**: `collection.json` into Postman
   - Test all CRUD operations
   - Verify real-time sync in frontend

2. **Browser Testing**:
   - Open browser developer tools (F12)
   - Monitor Network tab for API calls
   - Check Console for detailed logs

## Environment Configuration

### Backend Configuration

**File**: `src/main/resources/application.properties`
```properties
spring.application.name=Task-Management-System-Feature-UST
server.port=5555

# H2 Database Configuration
spring.datasource.url=jdbc:h2:mem:testdb
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=

# JPA Configuration
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.show-sql=true

# H2 Console (for development)
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console
```

### Frontend Configuration

**File**: `src/main/frontend/package.json`
```json
{
  "name": "task-management-frontend",
  "version": "1.0.0",
  "scripts": {
    "start": "webpack serve --mode development",
    "build": "webpack --mode production",
    "dev": "webpack serve --mode development --open"
  }
}
```

**File**: `src/main/frontend/webpack.config.js` (complete configuration)
```javascript
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: './src/index.tsx',
  // ... other configuration
  devServer: {
    static: {
      directory: path.join(__dirname, 'public'),
    },
    compress: true,
    port: 3000,
    hot: true,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:5555',
        changeOrigin: true,
        secure: false,
        logLevel: 'debug',
      },
    },
    historyApiFallback: true,
  },
};
```

## Production Deployment Considerations

### Backend Production
- **Database**: Replace H2 with production database (PostgreSQL/MySQL)
- **Security**: Add authentication and authorization
- **CORS**: Configure specific allowed origins
- **Port**: Use standard port (80/443) with reverse proxy

### Frontend Production
- **Build**: `npm run build` creates optimized bundle
- **Deployment**: Serve static files from web server
- **API URL**: Update API_BASE_URL to production backend URL
- **Proxy**: Remove proxy configuration in production

## Troubleshooting

### Common Issues

1. **CORS Errors**:
   - Ensure backend is running before frontend
   - Check proxy configuration in webpack.config.js
   - Verify backend CORS settings

2. **Connection Refused**:
   - Backend not running on port 5555
   - Firewall blocking connection
   - Port already in use

3. **Data Not Loading**:
   - Check browser console for API errors
   - Verify backend endpoints are accessible
   - Check React Query configuration

### Debug Tips

1. **Browser Console**: Open F12 and check Network tab
2. **Backend Logs**: Check Spring Boot application logs
3. **Database**: Use H2 console to verify data
4. **Postman**: Test API endpoints independently

## Integration Testing

### End-to-End Test Flow
1. Create user via Postman
2. Verify user appears in frontend dashboard (auto-refresh)
3. Update user via frontend UI
4. Verify changes reflected in backend
5. Delete user via frontend
6. Confirm removal in both frontend and backend

### Real-time Sync Verification
1. Open frontend in browser
2. Open Postman
3. Create new resource via Postman
4. Observe automatic update in frontend within 5 seconds
5. Manual refresh for immediate sync

## Additional Integration Files

### Documentation Files
- **Backend Integration Guide**: `BACKEND-INTEGRATION-GUIDE.md`
- **Postman Sync Guide**: `POSTMAN-SYNC-GUIDE.md`
- **CRUD Operations Guide**: `CRUD-OPERATIONS-GUIDE.md`
- **Setup Guide**: `SETUP-GUIDE.md`
- **JPA Mapping Documentation**: `jpa-mapping.md`

### Testing Files
- **Postman Collection**: `collection.json`
- **Frontend Simulator**: `frontend-backend-simulator.html`
- **React Test**: `react-test.html`
- **Frontend Preview**: `frontend-preview.html`

### Build and Deployment Files
- **Maven Configuration**: `pom.xml`
- **Maven Wrapper**: `mvnw`, `mvnw.cmd`
- **Git Configuration**: `.gitignore`, `.gitattributes`
- **Batch Scripts**: `correct-frontend-fix.bat`

## Project Structure Summary

```
Task-Management-System-Feature-UST/
├── src/
│   ├── main/
│   │   ├── java/com/techie_amit/
│   │   │   ├── TaskManagementSystemFeatureUstApplication.java
│   │   │   ├── controller/          # API Controllers
│   │   │   ├── service/            # Business Logic
│   │   │   ├── repository/         # Data Access
│   │   │   ├── entity/             # JPA Entities
│   │   │   ├── dto/                # Data Transfer Objects
│   │   │   ├── utility/            # Enums and Utilities
│   │   │   ├── exception/          # Exception Handling
│   │   │   ├── mapper/             # Object Mapping
│   │   │   └── config/             # Configuration
│   │   ├── resources/
│   │   │   └── application.properties
│   │   └── frontend/
│   │       ├── src/
│   │       │   └── App.tsx         # Main React Application
│   │       ├── public/
│   │       │   └── index.html
│   │       ├── package.json
│   │       ├── webpack.config.js
│   │       └── tsconfig.json
│   └── test/
├── collection.json                 # Postman Collection
├── backend-frontend-integration.md # This Document
├── BACKEND-INTEGRATION-GUIDE.md
├── POSTMAN-SYNC-GUIDE.md
├── CRUD-OPERATIONS-GUIDE.md
├── SETUP-GUIDE.md
├── jpa-mapping.md
└── pom.xml
```

This comprehensive integration guide provides complete visibility into how the Java 21 Spring Boot backend and React TypeScript frontend communicate, with specific file references and line numbers for easy navigation and understanding.
