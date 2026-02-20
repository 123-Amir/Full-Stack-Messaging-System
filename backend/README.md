# Django Messaging Backend

A Django REST API backend for the Full-Stack Messaging System supporting Email, SMS, and WhatsApp logs.

## Setup

### Prerequisites
- Python 3.8+
- PostgreSQL (or configure for SQLite in development)

### Installation

1. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Configure database in `.env` (use Supabase credentials or local PostgreSQL)

5. Run migrations:
```bash
python manage.py migrate
```

6. Create superuser (optional, for admin dashboard):
```bash
python manage.py createsuperuser
```

7. Run development server:
```bash
python manage.py runserver 0.0.0.0:5000
```

API will be available at `http://localhost:5000/api/`

## API Endpoints

### Emails
- `GET /api/emails/` - List all emails
- `POST /api/emails/` - Send new email
- `GET /api/emails/{id}/` - Retrieve specific email
- `DELETE /api/emails/{id}/` - Delete email

### SMS
- `GET /api/sms/` - List all SMS
- `POST /api/sms/` - Send new SMS
- `GET /api/sms/{id}/` - Retrieve specific SMS
- `DELETE /api/sms/{id}/` - Delete SMS

### WhatsApp
- `GET /api/whatsapp/` - List all WhatsApp messages
- `POST /api/whatsapp/` - Send new WhatsApp message
- `GET /api/whatsapp/{id}/` - Retrieve specific message
- `DELETE /api/whatsapp/{id}/` - Delete message

## Request/Response Examples

### Send Email
```bash
POST /api/emails/
{
  "recipient": "user@example.com",
  "subject": "Hello",
  "body": "This is a test email"
}
```

### Send SMS
```bash
POST /api/sms/
{
  "mobile": "+1234567890",
  "message": "Hello, this is a test SMS"
}
```

### Send WhatsApp
```bash
POST /api/whatsapp/
{
  "number": "+1234567890",
  "message": "Hello, this is a test WhatsApp message"
}
```

## Deployment

### Render
1. Connect GitHub repository to Render
2. Set build command: `pip install -r requirements.txt && python manage.py migrate`
3. Set start command: `gunicorn messaging_project.wsgi:application --bind 0.0.0.0:$PORT`
4. Add environment variables from `.env`

### Vercel (Frontend)
Frontend should point to Django backend API URL for production.

## Development

Run linter:
```bash
python manage.py check
```

Access admin dashboard at `http://localhost:5000/admin/`
