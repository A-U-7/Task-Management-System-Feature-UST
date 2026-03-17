# Development Commands Reference

## Java Commands

### Basic Java Commands
```bash
# Check Java version
java -version

# Compile Java files
javac FileName.java

# Run Java class
java ClassName

# Set JAVA_HOME (Windows)
set JAVA_HOME=C:\Program Files\Java\jdk-21

# Set JAVA_HOME (PowerShell)
$env:JAVA_HOME="C:\Program Files\Java\jdk-21"

# Check JAVA_HOME
echo $JAVA_HOME
```

### Process Management
```bash
# List Java processes
jps

# Kill Java process by PID
taskkill /PID <PID> /F

# Find processes using port
netstat -ano | findstr :5555

# Kill process using port (Windows)
netstat -ano | findstr :5555
taskkill /PID <PID> /F
```

## Maven Commands

### Basic Maven Commands
```bash
# Check Maven version
mvn -version

# Clean project
mvn clean

# Compile project
mvn compile

# Run tests
mvn test

# Package project
mvn package

# Install to local repository
mvn install

# Clean and package
mvn clean package

# Clean, compile, test, package
mvn clean compile test package

# Skip tests during build
mvn package -DskipTests

# Run with specific profile
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

### Spring Boot Specific Commands
```bash
# Start Spring Boot application
mvn spring-boot:run

# Start with specific port
mvn spring-boot:run -Dspring-boot.run.arguments=--server.port=8080

# Start with JVM arguments
mvn spring-boot:run -Dspring-boot.run.jvmArguments="-Xmx512m -Xms256m"

# Build executable JAR
mvn clean package

# Run executable JAR
java -jar target/task-management-system-feature-ust-0.0.1-SNAPSHOT.jar

# Run JAR with specific profile
java -jar target/task-management-system-feature-ust-0.0.1-SNAPSHOT.jar --spring.profiles.active=dev

# Run JAR with custom port
java -jar target/task-management-system-feature-ust-0.0.1-SNAPSHOT.jar --server.port=8080
```

### Maven Dependencies
```bash
# Download dependencies
mvn dependency:resolve

# Show dependency tree
mvn dependency:tree

# Update dependencies
mvn versions:display-dependency-updates

# Check for plugin updates
mvn versions:display-plugin-updates
```

## React/TypeScript Frontend Commands

### NPM Commands
```bash
# Check Node.js and NPM versions
node -version
npm -version

# Initialize new project
npm init -y

# Install dependencies
npm install

# Install specific package
npm install package-name

# Install dev dependency
npm install --save-dev package-name

# Install global package
npm install -g package-name

# Update packages
npm update

# Uninstall package
npm uninstall package-name

# Check for outdated packages
npm outdated

# Audit security vulnerabilities
npm audit
npm audit fix
```

### React Development Commands
```bash
# Start development server
npm start

# Start on specific port
npm start -- --port 3001

# Start without opening browser
npm start -- --no-open

# Build for production
npm run build

# Serve build locally
npx serve -s build

# Run tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Eject from Create React App (if using CRA)
npm run eject
```

### Webpack Commands (Custom Setup)
```bash
# Start development server with webpack
npm run dev
npm run start

# Build with webpack
npm run build

# Build with specific configuration
npm run build -- --config webpack.prod.js

# Watch mode for development
npm run watch

# Analyze bundle size
npm run analyze
```

### TypeScript Commands
```bash
# Check TypeScript version
npx tsc --version

# Compile TypeScript
npx tsc

# Compile in watch mode
npx tsc --watch

# Initialize TypeScript config
npx tsc --init

# Check TypeScript errors
npx tsc --noEmit

# Generate declaration files
npx tsc --declaration
```

## Port Management Commands

### Windows Port Management
```bash
# Find process using port
netstat -ano | findstr :3000
netstat -ano | findstr :5555

# Kill process by PID
taskkill /PID <PID> /F

# Kill all Node.js processes
taskkill /F /IM node.exe

# Kill all Java processes
taskkill /F /IM java.exe

# List all processes
tasklist

# Filter processes by name
tasklist | findstr node
tasklist | findstr java
```

### Cross-Platform Port Management (using PowerShell)
```bash
# Find process using port
Get-NetTCPConnection | Where-Object {$_.LocalPort -eq 3000}
Get-NetTCPConnection | Where-Object {$_.LocalPort -eq 5555}

# Kill process by PID
Stop-Process -Id <PID> -Force

# Kill all Node processes
Get-Process node | Stop-Process -Force

# Kill all Java processes
Get-Process java | Stop-Process -Force
```

## Server Management

### Starting Servers

#### Backend (Spring Boot)
```bash
# Method 1: Using Maven
mvn spring-boot:run

# Method 2: Using JAR file
java -jar target/task-management-system-feature-ust-0.0.1-SNAPSHOT.jar

# Method 3: With specific port
mvn spring-boot:run -Dspring-boot.run.arguments=--server.port=8080
java -jar target/task-management-system-feature-ust-0.0.1-SNAPSHOT.jar --server.port=8080
```

#### Frontend (React/TypeScript)
```bash
# Method 1: Using npm start
npm start

# Method 2: Using webpack directly
npx webpack serve --mode development

# Method 3: With specific port
npm start -- --port 3001
npx webpack serve --mode development --port 3001
```

### Stopping Servers

#### Backend
```bash
# Method 1: Ctrl+C in terminal (if running in foreground)
# Method 2: Kill process by PID
taskkill /PID <PID> /F

# Method 3: Kill all Java processes
taskkill /F /IM java.exe
```

#### Frontend
```bash
# Method 1: Ctrl+C in terminal (if running in foreground)
# Method 2: Kill process by PID
taskkill /PID <PID> /F

# Method 3: Kill all Node processes
taskkill /F /IM node.exe
```

## Port Configuration

### Changing Default Ports

#### Backend Port Configuration
```bash
# Method 1: Command line argument
mvn spring-boot:run -Dspring-boot.run.arguments=--server.port=8080
java -jar target/app.jar --server.port=8080

# Method 2: Environment variable
set SERVER_PORT=8080
mvn spring-boot:run

# Method 3: Application properties
# Edit src/main/resources/application.properties
server.port=8080
```

#### Frontend Port Configuration
```bash
# Method 1: Command line argument
npm start -- --port 3001

# Method 2: Environment variable
set PORT=3001
npm start

# Method 3: Webpack configuration
# Edit webpack.config.js
devServer: {
  port: 3001
}
```

## Database Commands (H2)

### H2 Console Access
```bash
# Access H2 console (when backend is running)
# URL: http://localhost:5555/h2-console

# Connection settings:
# JDBC URL: jdbc:h2:mem:testdb
# User Name: sa
# Password: (leave blank)
# Driver Class: org.h2.Driver
```

### Database Management
```bash
# View H2 console logs
# Check backend application logs for H2 initialization

# Reset database (restart application with create-drop)
mvn spring-boot:run
# Application will auto-recreate database on startup
```

## Development Workflow Commands

### Complete Development Setup
```bash
# Step 1: Start Backend
cd D:\AMIT_SB_LATEST_PROJECT\Task-Management-System-Feature-UST
mvn spring-boot:run

# Step 2: Start Frontend (in new terminal)
cd D:\AMIT_SB_LATEST_PROJECT\Task-Management-System-Feature-UST\src\main\frontend
npm start

# Step 3: Access Applications
# Backend: http://localhost:5555
# Frontend: http://localhost:3000
# H2 Console: http://localhost:5555/h2-console
```

### Production Build
```bash
# Build Backend
mvn clean package

# Build Frontend
cd src\main\frontend
npm run build

# Run Production Backend
java -jar target/task-management-system-feature-ust-0.0.1-SNAPSHOT.jar
```

## Troubleshooting Commands

### Common Issues
```bash
# Clear Maven cache
mvn dependency:purge-local-repository

# Clear NPM cache
npm cache clean --force

# Delete node_modules and reinstall
rmdir /s node_modules
npm install

# Rebuild Maven project
mvn clean install

# Check Maven dependencies
mvn dependency:tree

# Check NPM dependencies
npm ls
```

### Log and Debug Commands
```bash
# Run Maven with debug output
mvn spring-boot:run -X

# Run Spring Boot with debug logging
mvn spring-boot:run -Dspring-boot.run.jvmArguments="-Dlogging.level.root=DEBUG"

# Check React app in debug mode
npm start -- --verbose

# Build with detailed output
npm run build -- --verbose
```

## Quick Reference Cheat Sheet

### Backend Quick Start
```bash
cd D:\AMIT_SB_LATEST_PROJECT\Task-Management-System-Feature-UST
mvn spring-boot:run
# Access: http://localhost:5555
```

### Frontend Quick Start
```bash
cd D:\AMIT_SB_LATEST_PROJECT\Task-Management-System-Feature-UST\src\main\frontend
npm start
# Access: http://localhost:3000
```

### Kill All Processes
```bash
# Kill backend
taskkill /F /IM java.exe

# Kill frontend
taskkill /F /IM node.exe

# Kill specific port
netstat -ano | findstr :5555
taskkill /PID <PID> /F
```

### Change Ports
```bash
# Backend to port 8080
mvn spring-boot:run -Dspring-boot.run.arguments=--server.port=8080

# Frontend to port 3001
npm start -- --port 3001
```

This comprehensive command reference covers all essential development operations for the Task Management System.
