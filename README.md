# CodeLeveling

> **DSA is hard. But the journey isn't.**

CodeLeveling is a coding-practice platform built to help developers strengthen their problem-solving skills through a curated problem library, an in-browser code editor, and real code execution powered by a self-hosted **Judge0** instance.

<!-- Replace these placeholders with your actual repository screenshots. -->
<p align="center">
  <img src="./frontend/screenshots/landing-page.png" alt="CodeLeveling landing page" width="100%" />
</p>

<p align="center">
  <img src="./frontend/screenshots/problems-dashboard.png" alt="CodeLeveling problems dashboard" width="100%" />
</p>

<p align="center">
  <img src="./frontend/screenshots/problem-workspace.png" alt="CodeLeveling problem workspace and code editor" width="100%" />
</p>
<p align="center">
  <img src="./frontend/screenshots/test-cases.png" alt="test-cases" width="100%" />
</p>

---

## Contents

- [Overview](#overview)
- [Features](#features)
- [Supported Languages](#supported-languages)
- [How Code Execution Works](#how-code-execution-works)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [Database Setup](#database-setup)
- [Judge0 Setup](#judge0-setup)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [API Overview](#api-overview)
- [Screenshots](#screenshots)
- [Current Scope and Roadmap](#current-scope-and-roadmap)
- [Contributing](#contributing)
- [License](#license)

## Overview

CodeLeveling brings the core parts of a DSA practice workflow into one place:

1. Find problems by title, difficulty, and topic.
2. Open a problem to read its description, examples, and constraints.
3. Write a solution in the integrated Monaco editor.
4. Run the solution against the problem's configured test cases.
5. Review per-test-case results, execution status, runtime, and memory usage.
6. Revisit previous runs through submission history and track solved problems.

The frontend and backend are separate applications. The backend stores application data in PostgreSQL, while Judge0 runs submitted source code in its own execution environment.

## Features

### Problem Library

- Browse the available coding problems.
- Search problems by title.
- Filter by difficulty: Easy, Medium, and Hard.
- Filter by problem tags/topics.
- View problem descriptions, examples, constraints, and hints.
- See which problems have been marked as solved.

### In-Browser Coding Workspace

- Monaco Editor integration.
- Language selection for Java, Python, and JavaScript.
- Starter code snippets for each supported language.
- Problem description, examples, constraints, hints, and submission-history views.
- Run code without leaving the problem workspace.

### Code Execution and Results

- Execute code against the test cases configured for a problem.
- Send test-case executions to Judge0 as a batch.
- Poll Judge0 for execution results.
- Compare program output with expected output.
- Display individual test-case outcomes.
- Show execution status, standard output, errors/compilation output, runtime, and memory where available.
- Persist execution records and test-case results in PostgreSQL.
- Mark a problem as solved when all configured test cases pass.

### Progress and History

- Track problems solved by the signed-in user.
- View previous code-execution records.
- Review execution history for an individual problem.
- See aggregate submission counts for a problem.

### Personal Playlists

- Create named playlists.
- Add problems to a playlist.
- Remove problems from a playlist.
- View playlists and their associated problems.

### Authentication and Access Control

- Sign up, log in, and log out.
- Cookie-based authenticated API requests.
- Protected problem, execution, playlist, and submission endpoints.
- Role-based admin access for problem management endpoints.

### Problem Management

Users with the `ADMIN` role can access the protected problem-management interface and API operations for creating, updating, and deleting problems. Problem creation also validates the supplied reference solutions against the problem test cases through Judge0 before saving the problem.

> **Note:** Admin access depends on the authenticated user's role being set to `ADMIN`. The repository does not provide a public admin-registration flow.

## Supported Languages

| Language   | Judge0 language ID |
| ---------- | -----------------: |
| Java       |               `62` |
| Python     |               `71` |
| JavaScript |               `63` |

These IDs are used by the application when sending execution requests to Judge0.

## How Code Execution Works

Judge0 is a core part of CodeLeveling. It is responsible for compiling and executing user code; the CodeLeveling backend coordinates requests and evaluates the results.

### Execution lifecycle

1. The user selects a language and writes code in the Monaco editor.
2. The frontend sends the source code, Judge0 language ID, problem ID, test-case inputs, and expected outputs to the CodeLeveling API.
3. The backend creates one Judge0 submission for each configured test case.
4. The backend sends the submissions to the Judge0 **batch submissions API**.
5. Judge0 returns submission tokens.
6. The backend polls Judge0's batch endpoint until the executions have finished processing.
7. The backend compares each returned standard output with the corresponding expected output.
8. The backend calculates an overall result and stores the execution record and individual test-case results in PostgreSQL.
9. If every configured test case passes, the problem is recorded as solved for that user.
10. The frontend displays the results, including test-case status and available runtime/memory information.

```text
┌──────────────────────┐
│   React Frontend     │
│  Monaco Code Editor  │
└──────────┬───────────┘
           │ source code + language + test cases
           ▼
┌──────────────────────┐
│   Express Backend    │
│  Execution Controller│
└──────────┬───────────┘
           │ batch submissions
           ▼
┌──────────────────────┐
│   Self-hosted Judge0 │
│  Compile & Execute   │
└──────────┬───────────┘
           │ tokens + execution results
           ▼
┌──────────────────────┐
│   Express Backend    │
│ Compare & Persist    │
└──────────┬───────────┘
           │
           ├──────────────► PostgreSQL
           │                execution records,
           │                test-case results,
           │                solved problems
           ▼
┌──────────────────────┐
│   React Frontend     │
│ Display Test Results │
└──────────────────────┘
```

### Why self-host Judge0?

CodeLeveling is designed to connect to a **self-hosted Judge0 Community Edition instance**. Judge0 runs independently from the application backend and exposes an HTTP API that the backend uses to submit and retrieve code-execution results.

This separation keeps code execution outside the main Express application. It also means the Judge0 services must be running and reachable before the CodeLeveling execution feature—and problem creation's reference-solution validation—can work.

## Tech Stack

| Area                     | Technologies                                           |
| ------------------------ | ------------------------------------------------------ |
| Frontend                 | React 19, Vite                                         |
| Styling and UI           | Tailwind CSS 4, DaisyUI, Lucide React                  |
| Code editor              | Monaco Editor (`@monaco-editor/react`)                 |
| Routing                  | React Router                                           |
| State management         | Zustand                                                |
| Forms and validation     | React Hook Form, Zod                                   |
| Backend                  | Node.js, Express 5                                     |
| Database                 | PostgreSQL                                             |
| ORM / schema management  | Drizzle ORM, Drizzle Kit                               |
| Authentication           | JSON Web Tokens, HTTP-only cookie-based authentication |
| Code execution           | Self-hosted Judge0 Community Edition                   |
| Execution infrastructure | Docker, Docker Compose                                 |

## Architecture

CodeLeveling is organized as a frontend application and a backend API:

- **Frontend:** React single-page application served during development by Vite.
- **Backend:** Express API under `/api/v1`.
- **Database:** PostgreSQL, accessed through Drizzle ORM.
- **Execution service:** A separately hosted Judge0 instance, configured through `JUDGE0_API_URL`.

The browser communicates with the backend using credentialed Axios requests. The backend handles authentication, database operations, problem management, playlists, execution orchestration, and result persistence.

## Getting Started

### Prerequisites

Install the following before setting up the project:

- Node.js (use a current LTS release).
- npm.
- Git.
- Docker and Docker Compose.
- PostgreSQL, either installed locally or run through Docker.
- WSL 2 with Ubuntu if following the repository's Windows Judge0 setup guide.

### 1. Clone the repository

```bash
git clone https://github.com/Nehal-Adil/CodeLeveling.git
cd CodeLeveling
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Install frontend dependencies

Open another terminal from the repository root:

```bash
cd frontend
npm install
```

### 4. Configure environment variables

Create a backend `.env` file using `.env.sample` as a starting point, then set the values for your local environment.

See [Environment Configuration](#environment-configuration) below. In particular, configure `DATABASE_URL` and `JUDGE0_API_URL`.

### 5. Start PostgreSQL

The backend directory contains a Docker Compose configuration for PostgreSQL:

```bash
cd backend
docker compose up -d
```

The current compose file defines a PostgreSQL 16 container and persists its data in a Docker volume. Review and change the database username, password, and database name in `backend/docker-compose.yml` before using it.

### 6. Apply database migrations

From the `backend` directory:

```bash
npx drizzle-kit migrate
```

The migration configuration is in `backend/drizzle.config.js`, and migration files are in `backend/drizzle/`.

### 7. Set up Judge0

Follow the dedicated [Judge0 Setup](#judge0-setup) section and the detailed instructions in [`backend/docs/judge0_installation.md`](./backend/docs/judge0_installation.md).

### 8. Start the backend and frontend

Start the backend in one terminal:

```bash
cd backend
npm run dev
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Vite's development server is normally available at `http://localhost:5173`. The backend listens on the configured `PORT` (the sample configuration uses `5000`).

## Environment Configuration

Create `backend/.env` and configure the variables below.

| Variable             | Description                                                         | Example                                                 |
| -------------------- | ------------------------------------------------------------------- | ------------------------------------------------------- |
| `NODE_ENV`           | Runtime environment                                                 | `development`                                           |
| `PORT`               | Backend server port                                                 | `5000`                                                  |
| `DATABASE_URL`       | PostgreSQL connection string                                        | `postgresql://user:password@localhost:5432/leetcode_db` |
| `JWT_SECRET`         | Secret used to sign authentication tokens                           | Use a long random secret                                |
| `JWT_EXPIRE`         | Access-token expiry                                                 | `7d`                                                    |
| `JWT_REFRESH_SECRET` | Secret used for refresh tokens, if used by the auth implementation  | Use a separate long random secret                       |
| `JWT_REFRESH_EXPIRE` | Refresh-token expiry                                                | `30d`                                                   |
| `JUDGE0_API_URL`     | Base URL of your self-hosted Judge0 API                             | `http://localhost:2358`                                 |
| `CORS_ORIGIN`        | Allowed frontend origin (if you configure CORS through environment) | `http://localhost:5173`                                 |

Example:

```env
NODE_ENV=development
PORT=5000

DATABASE_URL="postgresql://YOUR_DB_USER:YOUR_DB_PASSWORD@localhost:5432/YOUR_DB_NAME"

JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRE=7d
JWT_REFRESH_SECRET=replace_with_a_different_long_random_secret
JWT_REFRESH_EXPIRE=30d

JUDGE0_API_URL=http://localhost:2358
```

**Important configuration notes**

- The execution utility reads `JUDGE0_API_URL` and appends Judge0 endpoints such as `/submissions/batch`. Set it to the base URL of your Judge0 instance, without an endpoint path.
- The checked-in `backend/.env.sample` currently lists `JUDGE0_HOST` and `JUDGE0_API_KEY`, but the execution code uses `JUDGE0_API_URL`. Use the variable expected by the code.
- The current backend CORS configuration allows `http://localhost:5173` directly in `backend/src/app.js`. If your frontend runs on another origin, update that configuration.
- Never commit real `.env` files, database passwords, JWT secrets, or other credentials.

## Database Setup

CodeLeveling uses PostgreSQL with Drizzle ORM.

The database schema includes tables for:

- Users
- Problems
- Solved problems
- Submissions / execution records
- Individual test-case results
- Playlists
- Problems associated with playlists

The schema definitions live in `backend/src/db/schema/`, while SQL migrations live in `backend/drizzle/`.

To apply the checked-in migrations:

```bash
cd backend
npx drizzle-kit migrate
```

### PostgreSQL Docker commands

```bash
# Start the database
docker compose up -d

# Check running containers
docker ps

# View database container logs
docker logs myLeetcode

# Stop the database
docker compose down
```

The Compose file uses a named volume so that database data persists when the container is stopped or recreated. Do not use the sample credentials from a development compose file in a production deployment.

## Judge0 Setup

> **Judge0 is required for code execution.** It is also used by the problem-creation flow to validate reference solutions against the configured test cases.

CodeLeveling expects a reachable, self-hosted Judge0 API. The repository's detailed Windows setup guide uses **WSL, Ubuntu, Docker, and Judge0 CE v1.13.1**.

### Follow the installation guide

The full, step-by-step instructions are maintained here:

**[`backend/docs/judge0_installation.md`](./backend/docs/judge0_installation.md)**

That guide covers:

1. Enabling WSL and installing Ubuntu on Windows.
2. Updating the Ubuntu environment.
3. Installing Docker and Docker Compose inside Ubuntu.
4. Downloading and extracting Judge0 CE v1.13.1.
5. Configuring secure Redis and PostgreSQL passwords in Judge0's environment file.
6. Starting Judge0's database and Redis services.
7. Starting the remaining Judge0 services.
8. Verifying the installation through the Judge0 API documentation page.

### Start Judge0

After completing the guide, start the Judge0 services from the extracted Judge0 directory. The guide uses:

```bash
docker-compose up -d db redis
sleep 10
docker-compose up -d
```

Wait for the services to initialize, then verify that the API documentation is reachable:

```text
http://localhost:2358/docs
```

If the documentation page loads, the Judge0 API is responding locally.

### Connect CodeLeveling to Judge0

In `backend/.env`, set:

```env
JUDGE0_API_URL=http://localhost:2358
```

Use the address reachable **from the backend process**. If the backend and Judge0 run in different machines, containers, or network environments, `localhost` may not point to the Judge0 host; use the appropriate reachable host address instead.

Restart the backend after changing the environment variable.

### Verify code execution

1. Confirm that Judge0 is running and its `/docs` page is reachable.
2. Confirm that `JUDGE0_API_URL` points to the Judge0 base URL.
3. Start PostgreSQL and apply the database migrations.
4. Start the CodeLeveling backend and frontend.
5. Sign in, open a problem, choose Java, Python, or JavaScript, and run the starter code against the problem's configured test cases.
6. Inspect the per-test-case results in the problem workspace.

### Troubleshooting

| Symptom                                            | What to check                                                                                |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Backend cannot connect to Judge0                   | Check that Judge0 containers are running and `JUDGE0_API_URL` is reachable from the backend. |
| Judge0 `/docs` does not load                       | Check Judge0 container status and logs; confirm that port `2358` is exposed.                 |
| Execution requests fail                            | Check the backend logs, Judge0 API URL, and Judge0 service health.                           |
| Code execution works inconsistently during startup | Allow Judge0's database, Redis, and worker services time to initialize before testing.       |
| Database connection fails                          | Check `DATABASE_URL`, PostgreSQL container status, credentials, and port mapping.            |

## Running the Application

For local development, run the services in separate terminals.

**Terminal 1 — PostgreSQL**

```bash
cd backend
docker compose up -d
```

**Terminal 2 — Backend API**

```bash
cd backend
npm run dev
```

**Terminal 3 — Frontend**

```bash
cd frontend
npm run dev
```

**Judge0** must also be running separately, following the instructions above.

Open the Vite URL shown in the frontend terminal (normally `http://localhost:5173`).

## Project Structure

```text
CodeLeveling/
├── backend/
│   ├── docs/
│   │   ├── docker-docs.md
│   │   └── judge0_installation.md
│   ├── drizzle/                 # PostgreSQL migration files
│   ├── src/
│   │   ├── controllers/         # API request handlers
│   │   ├── db/
│   │   │   └── schema/          # Drizzle table definitions
│   │   ├── middlewares/         # Authentication and role checks
│   │   ├── routes/              # API route definitions
│   │   ├── utils/               # Judge0 integration utilities
│   │   ├── app.js
│   │   └── index.js
│   ├── .env.sample
│   ├── docker-compose.yml       # PostgreSQL development service
│   └── package.json
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── hooks/
│       ├── Layouts/
│       ├── lib/
│       ├── pages/
│       ├── store/
│       ├── App.jsx
│       └── main.jsx
│
└── README.md
```

## API Overview

The backend API is prefixed with `/api/v1`.

| Resource       | Base path       | Purpose                                                                            |
| -------------- | --------------- | ---------------------------------------------------------------------------------- |
| Authentication | `/auth`         | Registration, login, logout, and authentication check                              |
| Problems       | `/problems`     | List and retrieve problems, retrieve solved problems, and admin problem management |
| Code execution | `/execute-code` | Execute source code against configured test cases                                  |
| Submissions    | `/submission`   | Retrieve the current user's execution history and problem submission counts        |
| Playlists      | `/playlist`     | Create and manage personal problem playlists                                       |

### Main endpoints

| Method   | Endpoint                                              | Purpose                                         |
| -------- | ----------------------------------------------------- | ----------------------------------------------- |
| `POST`   | `/api/v1/auth/register`                               | Register a user                                 |
| `POST`   | `/api/v1/auth/login`                                  | Log in                                          |
| `POST`   | `/api/v1/auth/logout`                                 | Log out                                         |
| `GET`    | `/api/v1/auth/check`                                  | Check current authentication                    |
| `GET`    | `/api/v1/problems/get-all-problems`                   | Get the problem list                            |
| `GET`    | `/api/v1/problems/get-problem/:id`                    | Get a problem                                   |
| `GET`    | `/api/v1/problems/get-solved-problems`                | Get solved problems for the current user        |
| `POST`   | `/api/v1/problems/create-problem`                     | Create a problem (admin)                        |
| `PUT`    | `/api/v1/problems/update-problem/:id`                 | Update a problem (admin)                        |
| `DELETE` | `/api/v1/problems/delete-problems/:id`                | Delete a problem (admin)                        |
| `POST`   | `/api/v1/execute-code`                                | Execute code against configured test cases      |
| `GET`    | `/api/v1/submission/get-all-submissions`              | Get the current user's execution history        |
| `GET`    | `/api/v1/submission/get-submission/:problemId`        | Get the current user's executions for a problem |
| `GET`    | `/api/v1/submission/get-submissions-count/:problemId` | Get execution count for a problem               |

All problem, execution, submission, and playlist endpoints shown above are subject to the authentication and role checks implemented by their respective routes.

## Current Scope and Roadmap

The README describes the functionality currently represented in the repository. Potential next steps include:

- Complete the end-to-end solution submission workflow, including a dedicated submit action and hidden test-case evaluation.
- Add automated backend and frontend tests.
- Add deployment-specific configuration and production setup documentation.
- Improve execution limits, error handling, and observability around Judge0 requests.
- Add richer user progress analytics.

## Contributing

Contributions, issues, and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Commit your changes:

   ```bash
   git commit -m "feat: describe your change"
   ```

4. Push your branch and open a pull request.

Please include a clear description of the change and screenshots for UI updates where appropriate.

## License

This project is licensed under the **Apache License 2.0**. See the [`LICENSE`](./LICENSE) file for details.
