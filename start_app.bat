@echo off
echo Starting Backend Server...
cd backend
start cmd /k "venv\Scripts\activate && uvicorn main:app --reload"

echo Starting Frontend Server...
cd ../frontend
start cmd /k "npm run dev"

echo Both servers started!
