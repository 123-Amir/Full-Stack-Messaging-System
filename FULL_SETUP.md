# Full-Stack Messaging System - Django Backend Setup

This guide explains how to run both the React frontend and Django backend for the Full-Stack Messaging System.

## Architecture Overview

```
┌─────────────────────┐
│  React Frontend     │
│  (Vite + TypeScript)│
└──────────┬──────────┘
           │
         HTTP
           │
┌──────────▼──────────┐
│  Django REST API    │
│  (Python)           │
└──────────┬──────────┘
           │
     PostgreSQL
           │
      Database
```

## Prerequisites

- Node.js 16+ (for frontend)
- Python 3.8+ (for backend)
- PostgreSQL 12+ (or SQLite for development)
- pip (Python package manager)

## Quick Start

### Option 1: Local Development Setup

#### Backend Setup

1. Create virtual environment:
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Create `.env` file in backend folder:
```bash
cp .env.example .env
```

4. Configure database connection:
   - For PostgreSQL: Update DB_* variables in .env
   - For SQLite (development): Update settings.py to use SQLite

5. Run migrations:
```bash
python manage.py migrate
```

6. Create superuser (optional):
```bash
python manage.py createsuperuser
```

7. Start Django development server:
```bash
python manage.py runserver 0.0.0.0:5000
```

Backend will run on `http://localhost:5000`

#### Frontend Setup

1. In project root, ensure `.env` has correct API URL:
```
VITE_API_URL=http://localhost:5000/api
```

2. Start Vite dev server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

3. Open browser to `http://localhost:5173` and start using the app!

### Option 2: Docker Setup (Optional)

Create `docker-compose.yml` in project root:

```yaml
version: '3.8'
services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: messaging_db
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  backend:
    build: ./backend
    command: sh -c "python manage.py migrate && gunicorn messaging_project.wsgi:application --bind 0.0.0.0:5000"
    ports:
      - "5000:5000"
    environment:
      - DB_NAME=messaging_db
      - DB_USER=postgres
      - DB_PASSWORD=postgres
      - DB_HOST=postgres
      - DB_PORT=5432
      - DEBUG=False
      - SECRET_KEY=your-secret-key-here
    depends_on:
      - postgres

  frontend:
    build:
      context: .
      dockerfile: Dockerfile.frontend
    ports:
      - "3000:3000"
    environment:
      - VITE_API_URL=http://localhost:5000/api

volumes:
  postgres_data:
```

Then run:
```bash
docker-compose up
```

## API Endpoints

All endpoints are prefixed with `/api/`

### Email Endpoints
- `GET /api/emails/` - List all emails
- `POST /api/emails/` - Create new email
- `GET /api/emails/{id}/` - Get specific email
- `DELETE /api/emails/{id}/` - Delete email

### SMS Endpoints
- `GET /api/sms/` - List all SMS
- `POST /api/sms/` - Create new SMS
- `GET /api/sms/{id}/` - Get specific SMS
- `DELETE /api/sms/{id}/` - Delete SMS

### WhatsApp Endpoints
- `GET /api/whatsapp/` - List all WhatsApp messages
- `POST /api/whatsapp/` - Create new WhatsApp message
- `GET /api/whatsapp/{id}/` - Get specific message
- `DELETE /api/whatsapp/{id}/` - Delete message

## Testing API Endpoints

### Using cURL

Send Email:
```bash
curl -X POST http://localhost:5000/api/emails/ \
  -H "Content-Type: application/json" \
  -d '{
    "recipient": "test@example.com",
    "subject": "Test",
    "body": "This is a test email"
  }'
```

Send SMS:
```bash
curl -X POST http://localhost:5000/api/sms/ \
  -H "Content-Type: application/json" \
  -d '{
    "mobile": "+1234567890",
    "message": "Hello, this is a test SMS"
  }'
```

Send WhatsApp:
```bash
curl -X POST http://localhost:5000/api/whatsapp/ \
  -H "Content-Type: application/json" \
  -d '{
    "number": "+1234567890",
    "message": "Hello via WhatsApp"
  }'
```

### Using Postman

1. Import the API endpoints from the backend README
2. Set base URL to `http://localhost:5000/api`
3. Create requests for each endpoint
4. Test CRUD operations

## Deployment

### Frontend Deployment (Vercel)

1. Push code to GitHub
2. Connect repository to Vercel
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Add environment variable: `VITE_API_URL=<production-api-url>`

### Backend Deployment (Render)

1. Push code to GitHub
2. Create new Web Service on Render
3. Connect GitHub repository
4. Set build command: `pip install -r requirements.txt && python manage.py migrate`
5. Set start command: `gunicorn messaging_project.wsgi:application --bind 0.0.0.0:$PORT`
6. Add environment variables:
   - `DEBUG=False`
   - `SECRET_KEY=<generate-secure-key>`
   - `ALLOWED_HOSTS=<your-domain>`
   - Database credentials

### Frontend Environment for Production

Update `.env` in production:
```
VITE_API_URL=https://your-backend-domain.com/api
```

## Troubleshooting

### CORS Errors

If you see CORS errors in browser console:

1. Check backend `CORS_ALLOWED_ORIGINS` in settings.py
2. Ensure frontend URL is in the list
3. Restart Django server

### Database Connection Errors

1. Verify PostgreSQL is running
2. Check DB credentials in `.env`
3. Ensure database exists: `createdb messaging_db`

### Port Already in Use

If port 5000 is busy:
```bash
python manage.py runserver 0.0.0.0:5001
```

Then update frontend `.env`:
```
VITE_API_URL=http://localhost:5001/api
```

### Migration Issues

Reset database (development only):
```bash
python manage.py migrate zero
python manage.py migrate
```

## Project Structure

```
project/
├── backend/
│   ├── messaging_project/      # Django project settings
│   ├── messaging_app/          # Django app with models and views
│   ├── manage.py
│   └── requirements.txt
├── src/
│   ├── components/             # React components
│   ├── lib/                    # API client and types
│   ├── App.tsx
│   └── main.tsx
├── .env                        # Frontend config
├── vite.config.ts
├── package.json
└── FULL_SETUP.md              # This file
```

## Development Tips

### Hot Reload

- Frontend: Automatic with Vite
- Backend: Automatic with Django dev server

### Admin Dashboard

Access Django admin at `http://localhost:5000/admin/`

Default superuser credentials (if created):
- Username: admin
- Password: (set during creation)

### Logging

View Django logs in terminal where server is running

View frontend logs in browser console (F12)

## Production Checklist

- [ ] Set `DEBUG=False` in production
- [ ] Generate secure `SECRET_KEY`
- [ ] Update `ALLOWED_HOSTS` with production domain
- [ ] Set up HTTPS
- [ ] Configure CORS for production domain
- [ ] Use environment variables for sensitive data
- [ ] Set up database backups
- [ ] Configure static files serving
- [ ] Set up logging and monitoring

## Support

For issues or questions:
1. Check logs in both frontend and backend
2. Verify environment variables
3. Ensure services are running
4. Check CORS configuration
5. Review API response status codes
