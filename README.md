# Full‑Stack Messaging System (React + Django)
Simple full‑stack messaging dashboard jahan se Email, SMS, aur WhatsApp logs dekh sakte ho aur naye messages create kar sakte ho.
Frontend: React + Vite + TypeScript
Backend: Django REST Framework

# Backend (Django)
Open a terminal in the backend folder:

cd backend
Create and activate virtualenv (Windows):

python -m venv venv
venv\Scripts\activate
(Linux/Mac):

python3 -m venv venv
source venv/bin/activate
Install dependencies (first time only):

pip install -r requirements.txt
Apply migrations:

python manage.py migrate
Start the backend server:

python manage.py runserver 0.0.0.0:5000
Backend will be running at:
http://localhost:5000/api/

# Frontend (React + Vite)
Open a second terminal in the project root (where package.json is):

cd "C:\Users\amirh\OneDrive\Desktop\AMIR\Full-Stack Messaging System\project"
Install dependencies (first time only):

npm install
Start the frontend dev server:

npm run dev
Open the app in your browser at:
http://localhost:5173