# Blood Bank Management System

A web-based blood bank management project with a browser-based frontend and a Laravel API backend. The project demonstrates basic account access, role-based dashboard navigation, and blood inventory operations for a small blood bank workflow.

> Academic / portfolio project. This repository should be treated as a development prototype, not as a production system for managing real patient or donor data.

## Main components

| Component | Location | Technology |
| --- | --- | --- |
| Frontend | Blood-bank-frontend/blood-bank-frontend/ | HTML, CSS, JavaScript |
| Backend API | blood-bank-backend/ | PHP, Laravel 12, Laravel Sanctum |
| Database | Configured in the backend .env file | SQLite by default in the example environment; other Laravel-supported drivers can be configured |

## Current functionality

- Login and registration screens
- Login through a Laravel API endpoint
- Token-based access using Laravel Sanctum
- Role-based navigation to admin, staff, and client dashboard pages
- Retrieve blood inventory records
- Add inventory records with blood group and volume
- Display donation date, expiry date, and an expiry-status indicator

The frontend currently calls the backend at http://127.0.0.1:8000. Update the API base URL in the frontend JavaScript if you run the backend on a different host or port.

## Project structure

~~~text
.
├── Blood-bank-frontend/
│   └── blood-bank-frontend/
│       ├── login.html
│       ├── register.html
│       ├── admin-dashboard.html
│       ├── staff-dashboard.html
│       ├── client-dashboard.html
│       └── *.js
└── blood-bank-backend/
    ├── app/
    │   ├── Http/Controllers/Api/
    │   └── Models/
    ├── database/
    │   ├── migrations/
    │   └── seeders/
    ├── routes/
    │   └── api.php
    └── composer.json
~~~

## Backend setup

### Requirements

- PHP 8.2 or later
- Composer
- A database supported by Laravel
- Node.js and npm if you need to build the Laravel frontend assets

### Install and configure Laravel

~~~bash
cd blood-bank-backend
composer install
cp .env.example .env
php artisan key:generate
~~~

On Windows PowerShell, use Copy-Item .env.example .env for the environment-file copy.

Configure the database settings in .env. The checked-in .env.example uses SQLite by default.

Run migrations and seed development data:

~~~bash
php artisan migrate --seed
~~~

Start the API:

~~~bash
php artisan serve
~~~

The backend should be available at http://127.0.0.1:8000.

## Frontend setup

Open a second terminal:

~~~bash
cd Blood-bank-frontend/blood-bank-frontend
python -m http.server 5500
~~~

Then open http://127.0.0.1:5500/login.html in a browser. You can also use the VS Code Live Server extension.

The JavaScript currently uses a local API URL. Keep the backend running on port 8000 or update the API URL in the frontend scripts.

## API endpoints

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| POST | /api/login | Public | Authenticate a user and return a Sanctum token |
| POST | /api/register | Public | Create a client account |
| GET | /api/inventory | Sanctum token required | Retrieve inventory records |
| POST | /api/inventory | Sanctum token required | Add a blood inventory record |

Send the token for protected requests in the Authorization header:

~~~http
Authorization: Bearer YOUR_TOKEN
Accept: application/json
~~~

## Security and development notes

- Do not commit .env, API tokens, database files, or real account credentials.
- The seed process reads optional administrator details from local environment variables; see blood-bank-backend/.env.example.
- Use test data only. Do not place real donor or patient information in this public repository.
- Review and test role authorization for inventory-changing operations before deployment.
- The frontend uses browser local storage for the access token; evaluate a safer session strategy before handling sensitive information.
- Run the API and frontend locally first and verify the registration, login, inventory, and expiry-display workflows.
