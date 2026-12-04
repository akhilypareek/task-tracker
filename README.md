# Task Tracker

A full-stack task tracker built using React.js, Node.js, Express.js, and PostgreSQL. It supports creating, listing, filtering, updating, and deleting tasks through REST APIs.

## Features

- Create tasks with title (1–100 characters) required and optional description.
- Task status : `TO DO`, `IN PROGRESS`, `DONE`.
- Task priority : `LOW`, `MEDIUM`, `HIGH`.
- Default status : `TO DO`; default priority: `MEDIUM`.
- Filter tasks by status.
- Server-side validation and database persistence.

## Tech Stack

- Frontend: React.js
- Backend: Node.js, Express.js
- Database: PostgreSQL
- Testing: Node.js Built-in Test Runner

## Backend Commands

|   Command     | Description |
|---------------|-------------|
| `npm run dev` | For starting server using Nodemon |
| `npm test`    | Run backend tests using Node.js test runner |

## Setup Instructions

### 1. Create Database

powershell :

psql -U postgres -d postgres -c "CREATE DATABASE task_tracker;"

### 2. Backend Setup

powershell :

cd backend
npm install
Copy-Item .env.example .env

Configure `.env`:

dotenv :

PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=task_tracker

Start backend:

powershell :

npm run dev

### 3. Frontend Setup

Open another terminal:

powershell :

cd frontend
npm install
Copy-Item .env.example .env
npm run dev

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description   |
|--------|----------|---------------|
| POST   | `/tasks` | Create a task |
| GET    | `/tasks` | Get all tasks |
| GET    | `/tasks?status=DONE` | Filter tasks |
| PATCH  | `/tasks/:id` | Update task status |
| DELETE | `/tasks/:id` | Delete a task |

**Example request:**

json :
{
  "title": "Prepare demo",
  "description": "Optional description",
  "status": "TO DO",
  "priority": "MEDIUM"
}

Response format:
- Success: `success: true` with response data.
- Error: `success: false` with a message and validation errors.
- HTTP status codes: `200`, `201`, `400`, `404`.

## Testing

**Backend tests:**

powershell :
cd backend
npm test

Tests that cover empty title validation and task status updates. 
Database queries are stubbed in the update test.

**Frontend checks:**

powershell :

cd frontend
npm run lint
npm run build

## Assumptions & Technical Decisions

- PostgreSQL was selected because the assignment task data follows a relational structure.
- Sequelize is used for database operations with bound parameters.
- Backend structure Routes → Controllers → Services → Repositories architecture.
- Yup provides validation at frontend level.
- Task timestamps are created using database `NOW()`.
- Routes follow the assignment's expected `/tasks` API structure.
- Authentication is outside the assignment scope; all tasks are currently global.

## Limitations

- No authentication or authorization.
- No pagination or sorting.
- Only task status can be updated; other fields cannot be edited.
- Permanent deletion without recovery.
- No frontend automated tests.
- Basic security and logging; not production-hardened.
- No rate limiting or production-level security hardening.

## Future Improvements

- JWT authentication and user-specific task ownership.
- Task editing and soft deletion.
- Pagination and sorting.
- Frontend unit tests and E2E testing.
- Docker and CI/CD using GitHub Actions.
- Security improvements using Helmet and rate limiting.
- API documentation using Swagger/OpenAPI.
- Versioned database migrations and application logging.

## Production Authentication Approach

For production, I would implement:

- User registration, login, refresh, and logout APIs.
- Password hashing using bcrypt.
- Short-lived JWT access tokens and secure refresh-token cookies.
- Authentication middleware and role-based access control (RBAC).
- User ownership checks on all task operations.
- Rate limiting, HTTPS, secure CORS, and environment-based secrets management.
