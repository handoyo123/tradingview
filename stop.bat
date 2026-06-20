@echo off
title ScalpPro - Stop Server
color 0C

echo.
echo  ╔══════════════════════════════════════════╗
echo  ║   Stopping ScalpPro server...           ║
echo  ╚══════════════════════════════════════════╝
echo.

taskkill /f /im node.exe 2>nul
if %errorlevel%==0 (
    echo [OK] Server stopped.
) else (
    echo [!] No server running.
)

echo.
pause
