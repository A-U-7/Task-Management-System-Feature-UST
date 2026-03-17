@echo off
echo ========================================
echo 🚨 React App Not Loading - Quick Fix
echo ========================================
echo.

echo 🔍 DIAGNOSING THE ISSUE...
echo.

echo Step 1: Check if React bundle is loading
echo Opening browser to test...
start "" "http://localhost:3000"
echo.
echo Please check browser console (F12) for errors
echo.

echo Step 2: Clear browser cache
echo Clearing cache might fix loading issues...
echo.

echo Step 3: Restart frontend server
echo Stopping current server...
taskkill /F /IM node.exe 2>nul
timeout /t 2 >nul
echo.
echo Starting fresh frontend server...
cd /d "%~dp0"
npm start
echo.

echo ========================================
echo 📋 If still not working:
echo ========================================
echo.
echo 1. Check Console errors (F12)
echo 2. Look for "bundle.js" errors
echo 3. Check for import/export errors
echo 4. Verify React components load
echo 5. Check Network tab for failed requests
echo.

echo 🎯 Expected: Beautiful Task Management System
echo 🚨 Current: Basic HTML loading screen
echo.

pause
