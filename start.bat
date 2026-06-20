@echo off
title ScalpPro Trading Platform
color 0A

echo.
echo  ╔══════════════════════════════════════════╗
echo  ║   SCALPPRO - Virtual XAUUSD Trading     ║
echo  ║   Starting server...                    ║
echo  ╚══════════════════════════════════════════╝
echo.

cd /d D:\trading_platform

echo [1/3] Checking dependencies...
if not exist "node_modules" (
    echo [!] node_modules not found, installing...
    call npm install --legacy-peer-deps
)

echo [2/3] Checking database...
call npx prisma generate 2>nul

echo [3/3] Starting dev server...
echo.
echo  ╔══════════════════════════════════════════╗
echo  ║   Server starting...                    ║
echo  ║   Browser will open automatically       ║
echo  ║   DO NOT close this window!             ║
echo  ║                                         ║
echo  ║   URL: http://localhost:3000            ║
echo  ╚══════════════════════════════════════════╝
echo.

:: Open browser after delay (server needs ~45s to compile)
start "" cmd /c "timeout /t 50 /nobreak >nul && start http://localhost:3000"

:: Start the server (blocks here)
call npm run dev
