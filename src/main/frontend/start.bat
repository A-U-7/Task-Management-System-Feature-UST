@echo off
echo Starting Task Management System Frontend...
echo.
echo Prerequisites:
echo 1. Make sure Java 21 backend is running on port 5555
echo 2. Node.js and npm should be installed
echo.
echo Installing dependencies...
npm install
echo.
echo Starting development server...
echo Frontend will be available at: http://localhost:3000
echo Backend should be running at: http://localhost:5555
echo.
npm start
