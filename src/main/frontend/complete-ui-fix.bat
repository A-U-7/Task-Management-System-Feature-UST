@echo off
echo ========================================
echo 🚀 COMPLETE FRONTEND UI FIX
echo ========================================
echo.

echo 🔍 STEP 1: Stop all processes
taskkill /F /IM node.exe 2>nul
timeout /t 3 >nul

echo 🔍 STEP 2: Clean cache and dependencies
cd /d "%~dp0"
echo Cleaning node_modules...
if exist node_modules rmdir /s /q node_modules
echo Cleaning dist folder...
if exist dist rmdir /s /q dist
echo.

echo 🔍 STEP 3: Install fresh dependencies
echo Installing dependencies...
npm install
echo.

echo 🔍 STEP 4: Start frontend with new UI
echo Starting React frontend...
npm start
echo.

echo ========================================
echo ✅ NEW UI FEATURES:
echo - Beautiful gradient sidebar
echo - Responsive design for mobile/desktop
echo - Real-time backend connection
echo - Working dashboard with statistics
echo - All CRUD pages functional
echo - Modern Ant Design components
echo ========================================

pause
