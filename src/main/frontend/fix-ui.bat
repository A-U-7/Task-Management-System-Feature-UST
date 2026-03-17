@echo off
echo ========================================
echo 🔍 Frontend UI Not Loading Fix
echo ========================================
echo.

echo 🚨 PROBLEM: React app not loading, showing basic HTML
echo.

echo 🔍 STEP 1: Check browser console
echo    Open http://localhost:3000
echo    Press F12 for Developer Tools
echo    Look for JavaScript errors in Console tab
echo.

echo 🔍 STEP 2: Check React components
echo    Looking for component import errors...
cd /d "%~dp0"
echo.

echo 🔧 STEP 3: Clear cache and restart
echo    Clearing browser cache might help
echo    Restarting frontend server...
taskkill /F /IM node.exe 2>nul
echo.
echo Starting frontend with fresh cache...
npm start
echo.

echo 🔍 STEP 4: Check webpack config
echo    Verifying webpack configuration...
if exist webpack.config.js (
    echo ✅ webpack.config.js exists
) else (
    echo ❌ webpack.config.js missing
)
echo.

echo 🔍 STEP 5: Check dependencies
echo    Verifying critical dependencies...
npm list react >nul 2>&1 && echo ✅ React installed || echo ❌ React missing
npm list antd >nul 2>&1 && echo ✅ Ant Design installed || echo ❌ Ant Design missing
npm list @tanstack/react-query >nul 2>&1 && echo ✅ React Query installed || echo ❌ React Query missing
echo.

echo 📋 Common fixes to try:
echo    1. Open browser in incognito mode
echo    2. Clear browser cache (Ctrl+Shift+Delete)
echo    3. Try different browser (Chrome, Firefox, Edge)
echo    4. Check if port 3000 is blocked by firewall
echo    5. Restart computer and try again
echo.

pause
