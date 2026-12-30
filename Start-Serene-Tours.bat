@echo off
title Serene Srilanka Tours - Local Server
cd /d "%~dp0"

echo ========================================================
echo   SERENE SRILANKA TOURS - STARTING APPLICATION
echo ========================================================

if not exist "node_modules" (
  echo Installing dependencies...
  call npm.cmd install
)

if not exist "dist\index.html" (
  echo Building production frontend bundle...
  call npm.cmd run build
)

echo Opening http://localhost:5000 in your default browser...
start "" cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:5000"

node server/server.js
pause
