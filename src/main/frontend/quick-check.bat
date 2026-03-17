@echo off
echo ========================================
echo 🔍 Frontend Error Diagnostic
echo ========================================
echo.

echo 📍 Checking current status...
echo.

echo 1. Frontend Server Status:
curl -s -o nul -w "HTTP: %%{http_code}" http://localhost:3000
if %errorlevel% equ 0 (
    echo ✅ Frontend is accessible
) else (
    echo ❌ Frontend not accessible
)
echo.

echo 2. Backend Server Status:
curl -s -o nul -w "HTTP: %%{http_code}" http://localhost:5555/api/users
if %errorlevel% equ 0 (
    echo ✅ Backend is accessible
) else (
    echo ❌ Backend not accessible
)
echo.

echo 3. TypeScript Compilation:
cd /d "%~dp0"
npx tsc --noEmit >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ TypeScript compilation passed
) else (
    echo ❌ TypeScript compilation failed
    echo Running detailed check:
    npx tsc --noEmit
)
echo.

echo 4. Node Modules Check:
if exist node_modules (
    echo ✅ node_modules exists
) else (
    echo ❌ node_modules missing - installing...
    npm install
)
echo.

echo 5. Package Dependencies:
echo Checking critical packages...
npm list react >nul 2>&1 && echo ✅ React installed || echo ❌ React missing
npm list antd >nul 2>&1 && echo ✅ Ant Design installed || echo ❌ Ant Design missing
npm list @tanstack/react-query >nul 2>&1 && echo ✅ React Query installed || echo ❌ React Query missing
npm list dayjs >nul 2>&1 && echo ✅ Dayjs installed || echo ❌ Dayjs missing
echo.

echo ========================================
echo 🚀 Quick Fix Options:
echo ========================================
echo.
echo 1. Clear browser cache and refresh
echo 2. Open browser console (F12) to see specific errors
echo 3. Check Network tab for failed requests
echo 4. Try incognito/private browser mode
echo.

echo 📞 If still having issues:
echo    - Take a screenshot of the error
echo    - Check browser console for red error messages
echo    - Ensure both servers are running
echo.

pause
