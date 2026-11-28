# Blood Bank API Backend

Laravel API backend for the Blood Bank Management System. It provides authentication endpoints and protected blood-inventory operations for the browser-based frontend.

## Stack

- PHP 8.2+
- Laravel 12
- Laravel Sanctum for API tokens
- Eloquent ORM and Laravel migrations
- SQLite by default in the example environment; configure another supported database in .env if required

## Implemented API routes

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| POST | /api/login | Public | Validate credentials and return a Sanctum token |
| POST | /api/register | Public | Register a client account and return a token |
| GET | /api/inventory | Sanctum token | Return inventory records |
| POST | /api/inventory | Sanctum token | Add a blood inventory record |

Protected requests should include:

~~~http
Authorization: Bearer YOUR_TOKEN
Accept: application/json
~~~

## Setup

### Requirements

- PHP 8.2+
- Composer
- A Laravel-supported database

### Install dependencies and configure the environment

~~~bash
composer install
cp .env.example .env
php artisan key:generate
~~~

On Windows PowerShell, use Copy-Item .env.example .env.

Configure the database connection in .env, then run:

~~~bash
php artisan migrate --seed
php artisan serve
~~~

The API is normally available at http://127.0.0.1:8000.

## Optional local administrator account

The seeder does not contain a default password. To create a local administrator account, add these values to your private .env file before running the seeder:

~~~dotenv
BLOODBANK_ADMIN_NAME="Local Administrator"
BLOODBANK_ADMIN_EMAIL=admin@example.test
BLOODBANK_ADMIN_PASSWORD=replace-with-a-unique-local-password
~~~

Use a unique development password. Never commit your .env file or use a development account in production.

## Useful commands

~~~bash
php artisan migrate
php artisan migrate:status
php artisan db:seed
php artisan test
~~~

## Important notes

- This is an academic / portfolio prototype and should use synthetic data only.
- The frontend expects the API to run at http://127.0.0.1:8000 unless its API URL is changed.
- Review role-based authorization for inventory write operations before deployment.
- Add automated tests for authentication, registration, inventory validation, and permissions before treating the API as production-ready.
