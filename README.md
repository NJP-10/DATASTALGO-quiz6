# Home Cleaning Services - Full Stack Application

A full-stack web application for managing and booking home cleaning services. Built with React frontend and Django backend with REST API.

## Project Structure

```
QUIZ6/
├── frontend/          # React frontend application
├── backend/           # Django backend API
├── myenv/             # Python virtual environment
└── README.md          # This file
```

## Prerequisites

- **Node.js** (v14+) and npm
- **Python** (v3.8+)
- **Git**

## Installation & Setup

### 1. Clone the Project

```bash
# Clone the repository
git clone <repository-url>
cd QUIZ6
```

### 2. Backend Setup

#### Install Python Dependencies

```bash
# Navigate to the backend directory
cd backend

# Activate virtual environment (if using one)
# On Windows:
..\myenv\Scripts\activate
# On macOS/Linux:
source ../myenv/bin/activate

# Install required packages
pip install django djangorestframework django-cors-headers

# Or install from requirements file (if available):
# pip install -r requirements.txt
```

#### Database Setup

```bash
# Create database migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Populate initial services data
python manage.py populate_services

# Create superuser for admin panel (optional)
python manage.py createsuperuser
```

### 3. Frontend Setup

```bash
# Navigate to the frontend directory
cd frontend

# Install npm dependencies
npm install

# The required packages include:
# - react-bootstrap
# - redux
# - react-redux
# - @reduxjs/toolkit
# - redux-thunk
# - axios
```

## Running the Application

### Start Backend Server

```bash
# From the backend directory
cd backend
python manage.py runserver
```

The backend API will be available at: `http://localhost:8000`

### Start Frontend Development Server

```bash
# From the frontend directory (in a new terminal)
cd frontend
npm start
```

The frontend will be available at: `http://localhost:3000`

## API Endpoints

Once both servers are running:

### Services API

- **GET** `/api/services/` - Fetch all services
- **GET** `/api/services/{id}/` - Fetch a specific service
- **POST** `/api/services/` - Create a new service
- **PUT** `/api/services/{id}/` - Update a service
- **DELETE** `/api/services/{id}/` - Delete a service

### Admin Panel

Access the Django admin panel at: `http://localhost:8000/admin/`

## Features

- ✅ View all cleaning services
- ✅ Click on service cards to view details
- ✅ Responsive design with Bootstrap
- ✅ Redux state management
- ✅ REST API with Django
- ✅ CORS enabled for frontend-backend communication
- ✅ Service management through admin panel
- ✅ Loading states and error handling

## Available Scripts

### Frontend

```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
npm run eject      # Eject from Create React App
```

### Backend

```bash
python manage.py runserver           # Start development server
python manage.py makemigrations      # Create migrations
python manage.py migrate             # Apply migrations
python manage.py populate_services   # Load initial data
python manage.py createsuperuser     # Create admin user
```

## Technology Stack

### Frontend
- React 18
- React Bootstrap
- Redux & Redux Thunk
- Axios
- React Router

### Backend
- Django 6.0
- Django REST Framework
- SQLite (default)
- Python 3.8+

## Troubleshooting

### Frontend can't connect to backend

- Ensure backend server is running on `http://localhost:8000`
- Check that CORS is properly configured in `backend/settings.py`
- Verify that `CORS_ALLOWED_ORIGINS` includes `http://localhost:3000`

### Database errors

```bash
# Reset migrations (if needed - development only)
python manage.py migrate zero services
python manage.py migrate
python manage.py populate_services
```

### Port already in use

```bash
# Run backend on different port
python manage.py runserver 8001

# Run frontend on different port
PORT=3001 npm start
```

## Environment Variables

No environment variables required for basic setup. For production:
- Set `DEBUG = False` in `backend/settings.py`
- Configure `ALLOWED_HOSTS` and `CORS_ALLOWED_ORIGINS`
- Use environment variables for sensitive data

## License

This project is part of DATASTALGO QUIZ6.

## Support

For issues or questions, please check:
- Backend setup: `backend/SETUP.md`
- Frontend documentation: `frontend/README.md`
