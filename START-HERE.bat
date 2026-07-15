@echo off
title PPMS - NTT DATA Project Portfolio Management System
color 1F

echo.
echo  ==========================================
echo   NTT DATA - PPMS Application Launcher
echo  ==========================================
echo.

set NODEPATH=C:\Program Files\Microsoft Visual Studio\18\Community\MSBuild\Microsoft\VisualStudio\NodeJs
set ROOTPATH=c:\Users\akshata.naik\OneDrive - NTT Ltd\Documents\VSCode\PPMS

echo  Starting Backend API Server (Port 5000)...
start "PPMS Backend - Port 5000" cmd /c ""%NODEPATH%\node.exe" "%ROOTPATH%\server\src\index.js" & pause"

echo  Waiting for backend to initialize...
timeout /t 3 /nobreak >nul

echo  Starting Frontend App (Port 3000)...
start "PPMS Frontend - Port 3000" cmd /c ""%ROOTPATH%\client\run-dev.bat" & pause"

echo  Waiting for frontend to start...
timeout /t 5 /nobreak >nul

echo.
echo  ==========================================
echo   APPLICATION IS RUNNING!
echo  ==========================================
echo.
echo   Frontend:  http://localhost:3000
echo   Backend:   http://localhost:5000
echo   API:       http://localhost:5000/api/health
echo.
echo   LOGIN CREDENTIALS:
echo   Admin:   admin@nttdata.com  / Admin@123
echo   Manager: sarah.johnson@nttdata.com / User@123
echo.
echo  Opening browser...
echo  ==========================================
echo.

timeout /t 2 /nobreak >nul
start "" "http://localhost:3000"

echo  Press any key to close this window...
pause >nul
