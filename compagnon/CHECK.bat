@echo off
title Loi 69-99 Compagnon - Diagnostic Check

where node >nul 2>&1
if errorlevel 1 (
    echo.
    echo   [ERROR] Node.js is not installed.
    echo           Please install LTS from https://nodejs.org
    echo.
    pause
    exit /b 1
)

node check.js
echo.
pause
