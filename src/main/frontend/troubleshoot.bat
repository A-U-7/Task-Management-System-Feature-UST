@echo off
echo ========================================
echo Frontend Error Troubleshooting Guide
echo ========================================
echo.

echo 🔍 STEP 1: Check if services are running
echo.
echo Frontend Status:
curl -s -o nul -w "HTTP %%{http_code}" http://localhost:3000
echo.
echo Backend Status:
curl -s -o nul -w "HTTP %%{http_code}" http://localhost:5555/api/users
echo.

echo 🔍 STEP 2: Common Browser Issues
echo.
echo 1. Open browser and go to: http://localhost:3000
echo 2. Press F12 to open Developer Tools
echo 3. Check CONSOLE tab for red errors
echo 4. Check NETWORK tab for failed requests
echo.

echo 🔍 STEP 3: Clear Browser Cache
echo.
echo Chrome/Edge: Ctrl+Shift+Delete
echo Firefox: Ctrl+Shift+Delete
echo Select "Cached images and files" and clear
echo.

echo 🔍 STEP 4: Restart Frontend
echo.
echo Stopping current frontend...
taskkill /F /IM node.exe 2>nul
echo.
echo Starting fresh frontend...
cd /d "%~dp0"
npm start
echo.

echo 🔍 STEP 5: If still getting errors:
echo.
echo Possible causes:
echo - Backend not running on port 5555
echo - Port 3000 already in use
echo - Browser extensions blocking
echo - Network/firewall issues
echo - Corrupted node_modules
echo.

echo Solutions:
echo 1. Ensure Java backend is running: ./mvnw spring-boot:run
echo 2. Use different port: npm start -- --port 3001
echo 3. Try incognito/private browser mode
echo 4. Reinstall dependencies: rmdir /s node_modules && npm install
echo.

pause
