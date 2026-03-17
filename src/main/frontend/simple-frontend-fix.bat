@echo off
echo ========================================
echo 🚀 SIMPLE FRONTEND FIX
echo ========================================
echo.

echo 🔍 STEP 1: Navigate to frontend directory
cd /d "D:\AMIT_SB_LATEST_PROJECT\Task-Management-System-Feature-UST\src\main\frontend"
echo Current directory: %CD%
echo.

echo 🔍 STEP 2: Stop all Node processes
echo Stopping any running Node.js processes...
taskkill /F /IM node.exe 2>nul
timeout /t 2 >nul

echo 🔍 STEP 3: Clean and reinstall
echo Cleaning cache and old files...
if exist node_modules rmdir /s /q node_modules
if exist dist rmdir /s /q dist
echo.

echo 🔍 STEP 4: Install dependencies
echo Installing fresh dependencies...
npm install --force
echo.

echo 🔍 STEP 5: Start frontend
echo Starting React frontend server...
npm start
echo.

echo ========================================
echo ✅ WHAT TO EXPECT:
echo - Beautiful gradient UI
echo - Working navigation
echo - Backend connection
echo - All CRUD pages
echo ========================================

echo 📋 If still not working:
echo 1. Open simple-fix.html in browser
echo 2. Check backend connection status
echo 3. Verify Java backend is running
echo 4. Check browser console for errors
echo ========================================

pause
