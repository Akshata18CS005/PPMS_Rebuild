@echo off
echo ============================================
echo   NTT DATA - Project Portfolio Management System
echo ============================================
echo.

echo Starting Backend Server (Port 5000)...
start "PPMS Backend" cmd /k "cd /d "%~dp0server" && set PATH=%PATH%;C:\Program Files\Microsoft Visual Studio\18\Community\MSBuild\Microsoft\VisualStudio\NodeJs && node src/index.js"

echo Waiting 3 seconds for backend to start...
timeout /t 3 /nobreak >nul

echo Starting Frontend Server (Port 3000)...
start "PPMS Frontend" cmd /k "cd /d "%~dp0client" && node_modules\.bin\vite"

echo.
echo ============================================
echo   PPMS is starting up...
echo   Backend:  http://localhost:5000
echo   Frontend: http://localhost:3000
echo ============================================
echo.

timeout /t 4 /nobreak >nul
start "" "http://localhost:3000"
