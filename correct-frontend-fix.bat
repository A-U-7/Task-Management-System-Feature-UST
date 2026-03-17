@echo off
echo ========================================
echo 🚀 CORRECTING PATH - Frontend Fix
echo ========================================
echo.

echo 🔍 STEP 1: Navigate to correct frontend directory
echo The frontend is located in: src/main/frontend
cd /d "D:\AMIT_SB_LATEST_PROJECT\Task-Management-System-Feature-UST\src\main\frontend"
echo Current directory: %CD%
echo.

echo 🔍 STEP 2: Stop any running processes
echo Stopping Node.js processes...
taskkill /F /IM node.exe 2>nul
timeout /t 2 >nul

echo 🔍 STEP 3: Clean cache and dependencies
echo Cleaning node_modules...
if exist node_modules (
    echo Removing node_modules...
    rmdir /s /q node_modules
)
echo Cleaning dist folder...
if exist dist (
    echo Removing dist...
    rmdir /s /q dist
)
echo.

echo 🔍 STEP 4: Install dependencies
echo Installing fresh dependencies...
npm install
echo.

echo 🔍 STEP 5: Start frontend server
echo Starting React frontend...
npm start
echo.

echo ========================================
echo ✅ FRONTEND SHOULD NOW SHOW:
echo - Beautiful gradient sidebar
echo - Responsive dashboard
echo - Connected to Java backend
echo - All CRUD operations working
echo - Mobile and desktop friendly
echo ========================================

pause
