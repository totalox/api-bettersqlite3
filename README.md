# Express Better-SQLite3 Authentication API

A small authentication API built with Express, TypeScript, Zod, bcrypt, JSON Web Tokens, CORS, and Better-SQLite3.

The application automatically creates a local SQLite database and a `users` table when it starts.

## Features

- User registration
- User login
- Password update
- Password hashing with bcrypt
- Request validation with Zod
- JWT authentication
- Local SQLite storage
- CORS and JSON request support

## Tech Stack

- Node.js
- Express 5
- TypeScript
- Better-SQLite3
- Zod
- bcrypt
- JSON Web Token
- dotenv
- CORS

## Requirements

- Node.js 20 or newer
- npm
- A native build toolchain supported by `better-sqlite3`

## Installation

1. Clone the repository:

```bash
git clone https://github.com/totalox/api-bettersqlite3.git
cd api-bettersqlite3
```

2. Install the dependencies:

```bash
npm install
```

3. Create the environment file:

```bash
cp .env.example .env
```

On Windows Command Prompt, use:

```cmd
copy .env.example .env
```

4. Configure `.env`:

```env
PORT=3000
JWT_SECRET=replace-with-a-long-random-secret
```

`JWT_SECRET` is required for login. Generate a strong secret before running the API.

## Running the API

Start the development server:

```bash
npm run dev
```

The API will listen on `http://localhost:3000` unless another `PORT` is configured.

## Database

The SQLite database is stored in `database.sqlite` at the project root.

The `users` table is created automatically with the following structure:

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);
```

Passwords are hashed with bcrypt and never stored in plain text.

## API Routes

All routes accept and return JSON.

### Home

```http
GET /
```

Response:

```text
Página Home
```

### Register

```http
POST /register
Content-Type: application/json
```

Request body:

```json
{
  "email": "user@example.com",
  "password": "secret123"
}
```

Success response:

```json
{
  "id": 1,
  "message": "Usuário user@example.com criado com sucesso"
}
```

The email must be valid and both fields must contain at least six characters.

### Login

```http
POST /login
Content-Type: application/json
```

Request body:

```json
{
  "email": "user@example.com",
  "password": "secret123"
}
```

Success response:

```json
{
  "token": "<jwt-token>",
  "user": {
    "id": 1,
    "email": "user@example.com"
  }
}
```

The JWT expires after one hour.

### Update Password

```http
POST /forget
Content-Type: application/json
```

Request body:

```json
{
  "email": "user@example.com",
  "password": "newsecret123"
}
```

Success response:

```json
{
  "message": "Senha atualizada com sucesso"
}
```

This endpoint updates the password for the email supplied in the request.

## Example Requests

### Register

```bash
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"user@example.com\",\"password\":\"secret123\"}"
```

### Login

```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"user@example.com\",\"password\":\"secret123\"}"
```

### Update Password

```bash
curl -X POST http://localhost:3000/forget \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"user@example.com\",\"password\":\"newsecret123\"}"
```

## Project Structure

```text
src/
  app.ts                    Express application setup
  server.ts                 HTTP server entry point
  config/
    express.ts              Express, CORS, JSON, and environment setup
  lib/
    sqlite.ts               SQLite connection and table initialization
  modules/
    auth/
      auth.route.ts         Authentication routes
      auth.controller.ts    HTTP handlers
      auth.service.ts       Database and bcrypt operations
      auth.schema.ts        Zod request schema
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the server with `tsx` in watch mode |

## Security Notes

- Use a strong, unique `JWT_SECRET` in production.
- Keep `.env` out of source control.
- Configure an appropriate CORS policy for production.
- Add authentication middleware to protect private routes.
- Add rate limiting and stronger password rules for public deployments.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).