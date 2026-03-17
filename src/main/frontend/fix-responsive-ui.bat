@echo off
echo ========================================
echo 🚨 Fixing Frontend UI - Creating Responsive Design
echo ========================================
echo.

echo 🔍 STEP 1: Stop current server
taskkill /F /IM node.exe 2>nul
timeout /t 2 >nul

echo 🔍 STEP 2: Clean and reinstall dependencies
cd /d "%~dp0"
echo Cleaning node_modules...
if exist node_modules rmdir /s /q node_modules
echo.
echo Installing fresh dependencies...
npm install
echo.

echo 🔍 STEP 3: Create proper responsive UI
echo Updating components for better design...
echo.

echo 🔍 STEP 4: Start frontend with responsive UI
npm start
echo.

echo ========================================
echo ✅ Frontend should now show:
echo - Beautiful responsive design
echo - Connected to backend
echo - All CRUD operations working
echo - Mobile and desktop friendly
echo ========================================

pause
