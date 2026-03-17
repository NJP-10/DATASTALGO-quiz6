# Backend Setup Instructions

## Create and Apply Migrations

Run these commands from the backend directory:

```bash
# Create migrations for the Service model
python manage.py makemigrations

# Apply migrations to the database
python manage.py migrate
```

## Populate Initial Data

```bash
# Load initial services data into the database
python manage.py populate_services
```

## Start the Django Development Server

```bash
# Run the Django server on localhost:8000
python manage.py runserver
```

## API Endpoints

Once the server is running, you can access:

- **List all services**: `GET http://localhost:8000/api/services/`
- **Get single service**: `GET http://localhost:8000/api/services/{id}/`
- **Create service**: `POST http://localhost:8000/api/services/`
- **Update service**: `PUT http://localhost:8000/api/services/{id}/`
- **Delete service**: `DELETE http://localhost:8000/api/services/{id}/`
- **Admin panel**: `http://localhost:8000/admin/`

## Install Required Package

If not already installed:
```bash
pip install django-cors-headers
```

## Notes

- The Service model has been created with fields matching the frontend dummy data
- CORS has been configured to allow requests from `http://localhost:3000` (React frontend)
- The API uses Django Rest Framework's ViewSet for automatic CRUD operations
