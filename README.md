<<<<<<< HEAD
# E-commerce User API - Web Engineering Assignment 2

[![Tests](https://github.com/YOUR-GITHUB-USERNAME/AbrarHussain-Web-Assignment-02/actions/workflows/test.yml/badge.svg)](https://github.com/YOUR-GITHUB-USERNAME/AbrarHussain-Web-Assignment-02/actions/workflows/test.yml)

An Express.js user-registration API with a real PostgreSQL integration test and GitHub Actions continuous integration.

**Created by:** Abrar Hussain  
**Roll No.:** 9248336

> Before publishing, replace both occurrences of `YOUR-GITHUB-USERNAME` in the badge above with your GitHub username.

## Assignment requirements covered

| Requirement | Implementation |
| --- | --- |
| `POST /users` integration test | `tests/users.integration.test.js` sends a real HTTP request with Supertest. |
| PostgreSQL database | The application uses the `pg` library and a real `ecommerce_test` database. |
| No mocking | No HTTP or database mocks are used. |
| Verify persistence | The test queries PostgreSQL after the API request and verifies the inserted row. |
| Test-data cleanup | Each created test user is deleted after the test. |
| GitHub Actions CI | `.github/workflows/test.yml` runs on every push. |
| Install and test in CI | The workflow runs `npm install` followed by `npm test`. |

## Tech stack

- Node.js 20+
- Express.js
- PostgreSQL 16+ (PostgreSQL 18 is also supported)
- Jest and Supertest
- GitHub Actions

## Project structure

```text
.
├── .github/workflows/test.yml      # GitHub Actions workflow
├── src/
│   ├── app.js                      # Express API and POST /users route
│   ├── db.js                       # PostgreSQL connection pool
│   └── server.js                   # Application entry point
├── tests/users.integration.test.js # Real PostgreSQL integration test
├── .env.example                    # Database connection template
├── package.json
└── README.md
```

## Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/) 20 or newer
- [PostgreSQL](https://www.postgresql.org/download/) with a database named `ecommerce_test`
- Git (to clone the repository)

The local default connection is:

```text
Host: localhost
Port: 5432
Database: ecommerce_test
Username: postgres
Password: 5432
```

## Clone and install

```bash
git clone https://github.com/<YOUR-GITHUB-USERNAME>/AbrarHussain-Web-Assignment-02.git
cd AbrarHussain-Web-Assignment-02
npm install
Copy-Item .env.example .env
```

## Database setup

### Option 1: Use your installed PostgreSQL server

Create the database once, if it does not already exist:

```sql
CREATE DATABASE ecommerce_test;
```

The test creates the `users` table automatically. The project reads the connection string from `.env`.

Create `.env` from the provided template after cloning:

```powershell
Copy-Item .env.example .env
```

Then edit `.env` if your PostgreSQL connection details differ:

```env
DATABASE_URL=postgresql://postgres:5432@localhost:5432/ecommerce_test
```

`.env` is ignored by Git, so local credentials are never uploaded. `.env.example` is safe to commit and documents the required variable.

## Run the automated integration test

```bash
npm test
```

Expected result:

```text
PASS tests/users.integration.test.js
Tests:       1 passed, 1 total
```

The test performs these real operations:

1. Creates the `users` table if it does not exist.
2. Sends `POST /users` to the Express application.
3. Confirms the API returns `201 Created` and the user data.
4. Queries PostgreSQL directly to confirm the row was stored.
5. Deletes the inserted test row after the test completes.

## Run and verify the API manually

Start the server:

```bash
npm start
```

The API runs at `http://localhost:3000`.

Open a second terminal and create a user.

**PowerShell:**

```powershell
$body = @{ name = 'Abrar Hussain'; email = 'abrar@example.com'; password = 'safe-password-123' } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri http://localhost:3000/users -ContentType 'application/json' -Body $body
```

**cURL:**

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Abrar Hussain","email":"abrar@example.com","password":"safe-password-123"}'
```

Expected response: HTTP `201 Created`, with the new user's `id`, `name`, and `email`. The password is not returned.

To confirm the user exists in PostgreSQL:

```sql
SELECT id, name, email, created_at FROM users;
```

## GitHub Actions CI

The workflow at `.github/workflows/test.yml` runs automatically on **every push**. It:

1. Checks out the repository.
2. Starts a PostgreSQL 16 service.
3. Installs dependencies using `npm install`.
4. Runs the integration test using `npm test`.

After pushing to GitHub, open the repository’s **Actions** tab and confirm that the **Test** workflow has a green check mark.

## Useful commands

| Command | Purpose |
| --- | --- |
| `npm install` | Download project dependencies. |
| `npm start` | Start the API server on port 3000. |
| `npm test` | Run the PostgreSQL integration test. |

## API reference

### `POST /users`

Request body:

```json
{
  "name": "Abrar Hussain",
  "email": "abrar@example.com",
  "password": "safe-password-123"
}
```

Success response: `201 Created`

```json
{
  "user": {
    "id": 1,
    "name": "Abrar Hussain",
    "email": "abrar@example.com",
    "created_at": "2026-12-05T00:00:00.000Z"
  }
}
```

Missing required fields return `400 Bad Request`. Reusing an existing email returns `409 Conflict`.
=======
# Abrar-Hussain-BSCS-5th-Web-Engineering-Assignment-02
>>>>>>> 3251ac2b7b74debf7eb1d681961222970590bf62
