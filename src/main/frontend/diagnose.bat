@echo off
echo ========================================
echo Frontend Error Diagnostic Tool
echo ========================================
echo.

echo 1. Checking Node.js and npm...
node --version
npm --version
echo.

echo 2. Checking if frontend is running...
curl -s -o nul -w "%%{http_code}" http://localhost:3000
if %errorlevel% equ 0 (
    echo ✅ Frontend is accessible on port 3000
) else (
    echo ❌ Frontend not accessible on port 3000
)
echo.

echo 3. Checking backend connection...
curl -s -o nul -w "%%{http_code}" http://localhost:5555/api/users
if %errorlevel% equ 0 (
    echo ✅ Backend is accessible on port 5555
) else (
    echo ❌ Backend not accessible on port 5555
)
echo.

echo 4. Checking for missing dependencies...
cd /d "%~dp0"
if not exist node_modules (
    echo ❌ node_modules not found
    echo Installing dependencies...
    npm install
) else (
    echo ✅ node_modules exists
)
echo.

echo 5. Checking TypeScript compilation...
npx tsc --noEmit
if %errorlevel% equ 0 (
    echo ✅ TypeScript compilation successful
) else (
    echo ❌ TypeScript compilation failed
)
echo.

echo 6. Common issues and solutions:
echo    - Clear browser cache and refresh
echo    - Check browser console (F12) for errors
echo    - Ensure backend is running on port 5555
echo    - Restart frontend: npm start
echo    - Reinstall dependencies: rm node_modules && npm install
echo.

echo 7. If you're still seeing errors:
echo    - Open browser developer tools (F12)
echo    - Check Console tab for JavaScript errors
echo    - Check Network tab for failed API requests
echo    - Take a screenshot of the errors
echo.

pause
