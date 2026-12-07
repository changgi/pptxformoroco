@echo off
title Loi 69-99 Compagnon

echo.
echo   ============================================================
echo            Loi 69-99 Compagnon - Starting server...
echo   ============================================================
echo.

REM Check Node.js installation
where node >nul 2>&1
if errorlevel 1 (
    echo   [ERROR] Node.js is not installed.
    echo           Please install LTS from https://nodejs.org
    echo.
    pause
    exit /b 1
)

REM Check .env file
if not exist .env (
    echo   [ERROR] .env file not found.
    echo           Copy .env.example to .env and add your API key.
    echo.
    pause
    exit /b 1
)

echo   Browser will open automatically in 3 seconds...
echo.

REM Open browser after 3 seconds
start "" cmd /c "timeout /t 3 /nobreak > nul && start http://localhost:3939"

REM Run server
node server.js

pause
