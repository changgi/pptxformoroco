@echo off
chcp 65001 > nul
title Loi 69-99 Compagnon - 사전 진단

where node >nul 2>&1
if errorlevel 1 (
    echo.
    echo   [ERROR] Node.js가 설치돼 있지 않습니다.
    echo            https://nodejs.org 에서 LTS 버전을 설치하세요.
    echo.
    pause
    exit /b 1
)

node 점검.js
echo.
pause
