#!/bin/bash

set -e

echo "=========================================="
echo "Full-Stack Messaging System"
echo "=========================================="
echo ""

# Check if backend venv exists
if [ ! -d "backend/venv" ]; then
    echo "Creating Python virtual environment..."
    cd backend
    python -m venv venv
    source venv/bin/activate  # Unix/MacOS
    # For Windows use: venv\Scripts\activate
    pip install -r requirements.txt
    cd ..
else
    echo "Virtual environment found"
fi

# Check if .env exists in backend
if [ ! -f "backend/.env" ]; then
    echo "Creating backend .env file..."
    cp backend/.env.example backend/.env
    echo "Please edit backend/.env with your database credentials"
fi

echo ""
echo "Starting services..."
echo ""

# Start backend in background
echo "Starting Django backend on http://localhost:5000..."
cd backend
source venv/bin/activate
python manage.py runserver 0.0.0.0:5000 &
BACKEND_PID=$!
cd ..

# Start frontend
echo "Starting React frontend on http://localhost:5173..."
npm run dev &
FRONTEND_PID=$!

echo ""
echo "=========================================="
echo "Services started!"
echo ""
echo "Frontend:  http://localhost:5173"
echo "Backend:   http://localhost:5000"
echo "Admin:     http://localhost:5000/admin"
echo ""
echo "Press Ctrl+C to stop both services"
echo "=========================================="
echo ""

# Handle Ctrl+C to stop both processes
trap "kill $BACKEND_PID $FRONTEND_PID" EXIT

wait
