@echo off
REM PEDEUDI - Application Startup Script for Windows
REM Date: March 28, 2026
REM Instructions for running the full application

cls
echo.
echo ======================================
echo.
echo   PEDEUDI - COMPLETE APPLICATION
echo   Starting Services...
echo.
echo ======================================
echo.

REM Check if running from correct directory
if not exist "pedeudi-backend" (
    echo ERROR: Please run this script from e:\sas directory
    echo Current directory: %CD%
    pause
    exit /b 1
)

REM Step 1: Check Node.js
echo [1/5] Checking prerequisites...
where node >nul 2>nul
if errorlevel 1 (
    echo ERROR: Node.js not found. Please install Node.js first.
    pause
    exit /b 1
)
echo [OK] Node.js found
echo.

REM Step 2: Check Backend
echo [2/5] Checking backend dependencies...
if not exist "pedeudi-backend\node_modules" (
    echo [WARN] Installing backend dependencies...
    cd pedeudi-backend
    call npm install
    cd ..
)
echo [OK] Backend ready
echo.

REM Step 3: Check Frontend
echo [3/5] Checking frontend dependencies...
if not exist "pedeudi-frontend\node_modules" (
    echo [WARN] Installing frontend dependencies...
    cd pedeudi-frontend
    call npm install
    cd ..
)
echo [OK] Frontend ready
echo.

REM Step 4: Check Database
echo [4/5] Checking database...
cd pedeudi-backend
if not exist "dev.db" (
    echo [WARN] Initializing database...
    call npm run prisma:seed
    echo [OK] Database initialized
) else (
    echo [OK] Database found
)
cd ..
echo.

REM Step 5: Start Services
echo [5/5] Starting application...
echo.
echo ======================================
echo   MANUAL START REQUIRED
echo ======================================
echo.
echo Open TWO new PowerShell/CMD windows and run:
echo.
echo WINDOW 1 - BACKEND:
echo   cd e:\sas\pedeudi-backend
echo   npx nest start --watch
echo.
echo WINDOW 2 - FRONTEND:
echo   cd e:\sas\pedeudi-frontend
echo   npm run dev
echo.
echo ======================================
echo.
echo Then open your browser:
echo   http://localhost:5173
echo.
echo Test Accounts:
echo   Email: admin@pedeudi.com
echo   Password: Test@123
echo.
echo   OR
echo.
echo   Email: owner1@restaurant.com
echo   Password: Test@123
echo.
echo ======================================
echo.
pause
