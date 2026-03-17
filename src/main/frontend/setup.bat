@echo off
echo ========================================
echo Frontend Setup Verification Script
echo ========================================
echo.

echo 1. Checking Node.js installation...
node --version
if %errorlevel% neq 0 (
    echo ❌ Node.js not found. Please install Node.js first.
    pause
    exit /b 1
)
echo ✅ Node.js found

echo.
echo 2. Checking npm installation...
npm --version
if %errorlevel% neq 0 (
    echo ❌ npm not found.
    pause
    exit /b 1
)
echo ✅ npm found

echo.
echo 3. Checking if backend is running on port 5555...
curl -s http://localhost:5555/api/users >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Backend not running on port 5555
    echo Please start the backend first:
    echo cd Task-Management-System-Feature-UST
    echo ./mvnw spring-boot:run
    pause
    exit /b 1
)
echo ✅ Backend is running

echo.
echo 4. Installing frontend dependencies...
npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)
echo ✅ Dependencies installed

echo.
echo 5. Starting frontend development server...
echo Frontend will be available at: http://localhost:3000
echo Press Ctrl+C to stop the server
echo.
npm start
