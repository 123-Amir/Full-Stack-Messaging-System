@echo off
REM Windows batch script to start both frontend and backend

setlocal enabledelayedexpansion

echo ==========================================
echo Full-Stack Messaging System
echo ==========================================
echo.

REM Check if backend venv exists
if not exist "backend\venv" (
    echo Creating Python virtual environment...
    cd backend
    python -m venv venv
    call venv\Scripts\activate.bat
    pip install -r requirements.txt
    cd ..
) else (
    echo Virtual environment found
)

REM Check if .env exists in backend
if not exist "backend\.env" (
    echo Creating backend .env file...
    copy backend\.env.example backend\.env
    echo Please edit backend\.env with your database credentials
)

echo.
echo Starting services...
echo.

REM Start backend in new window
echo Starting Django backend on http://localhost:5000...
start "Django Backend" cmd /k "cd backend && venv\Scripts\activate.bat && python manage.py runserver 0.0.0.0:5000"

REM Start frontend in new window
echo Starting React frontend on http://localhost:5173...
start "React Frontend" cmd /k "npm run dev"

echo.
echo ==========================================
echo Services started!
echo.
echo Frontend:  http://localhost:5173
echo Backend:   http://localhost:5000
echo Admin:     http://localhost:5000/admin
echo.
echo Close the windows to stop the services
echo ==========================================
echo.

REM Keep this window open
pause
