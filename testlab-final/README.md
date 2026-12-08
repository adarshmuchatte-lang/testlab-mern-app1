# TestLab 3.0 — Mini Online Test App (MERN)

The final combined edition of the full-stack online assessment app prepared for the Infinity Classes internship assignment. It combines the premium TestLab interface with a persistent assessment-session approach: answers are autosaved to MongoDB, the deadline is server-owned, and an unfinished attempt resumes after refresh instead of receiving a fresh timer.

**Stack:** MongoDB, Express, React, Vite, Node.js, Mongoose, JWT, bcrypt, Helmet and Lucide icons.

## Features

### Student experience
- Distinctive, responsive TestLab interface with a dark graphite visual system, electric-lime accents, CSS orbital hero scene, animated feature ticker, and interactive sample question.
- Registration and login with bcrypt password hashing and signed JWT sessions.
- Ten random active MCQs per assessment, one question per screen, Previous/Next navigation and a question navigator.
- Ten-minute assessment window controlled by the server. Refreshing the page resumes the same attempt and remaining time.
- Every selected answer is autosaved to the active session. Correct answers are never sent to the browser before submission.
- Server-side scoring, automatic timeout handling, answer review with correct answers/explanations, and attempt history.
- Past attempts can be reopened from history for review.

### Admin experience
- Admin-only question management: create, edit, activate/deactivate and delete questions.
- Server-side validation and access control for admin routes.
- Twenty starter questions seeded on a fresh database; add more through the admin panel if desired.

### Integrity and implementation details
- MongoDB enforces one active session per student via a partial unique index.
- The server stores a question snapshot, selected answers, start time and deadline for each active test. Changes to the question bank do not alter an in-progress or previously completed attempt.
- The browser never receives the answer key during the test. Scoring is always calculated on the server.
- Duplicate submissions are guarded with an atomic active-session claim and a unique session-to-attempt index.
- Helmet security headers, CORS configuration, API rate limiting, request size limits and owner checks for attempt history are included.

This project is an internship assignment starter, not a proctored or formally audited examination platform. Do not use it for high-stakes testing without further security review and operational controls.

## Requirements

- Node.js 20 or newer
- MongoDB Atlas or another MongoDB instance
- Git and a GitHub account for submission

## Run locally

### 1. Configure the backend

Open a terminal in `server`:

```bash
npm install
```

Copy `.env.example` to `.env` and configure at least:

- `MONGODB_URI`: your MongoDB connection string.
- `JWT_SECRET`: a random secret at least 32 characters long.
- `CLIENT_ORIGIN=http://localhost:5173`
- `ADMIN_EMAIL` and `ADMIN_PASSWORD`: your own admin login. Set a strong password before deployment.

In MongoDB Atlas, create a database user and allow your development IP in Network Access. Then seed the admin and starter questions and start the server:

```bash
npm run seed:admin
npm run dev
```

The API runs at `http://localhost:5000`. Health check: `http://localhost:5000/api/health`.

### 2. Run the frontend

In a second terminal, open `client`:

```bash
npm install
cp .env.example .env
npm run dev
```

Open the Vite URL shown in the terminal, usually `http://localhost:5173`.

Register a normal account to take a test. Sign in using the admin credentials configured in `server/.env` to manage questions.

## API overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create an account |
| POST | `/api/auth/login` | Public | Sign in |
| GET | `/api/auth/me` | Authenticated | Read the current user |
| POST | `/api/tests/start` | Authenticated | Start a test or resume the active session |
| PUT | `/api/tests/:sessionId/answer` | Session owner | Autosave one selected option |
| POST | `/api/tests/submit` | Authenticated | Submit and score the session on the server |
| GET | `/api/tests/history` | Authenticated | List the current user's past attempts |
| GET | `/api/tests/history/:id` | Attempt owner | Review a past result |
| GET | `/api/questions/admin` | Admin | List questions |
| POST | `/api/questions` | Admin | Create a question |
| PUT | `/api/questions/:id` | Admin | Update a question |
| DELETE | `/api/questions/:id` | Admin | Delete a question |

All protected routes require `Authorization: Bearer <token>`.

## Deployment

### Backend (Render or another Node host)

1. Push this project to GitHub.
2. Create a Web Service with root directory `server`, build command `npm install`, and start command `npm start`.
3. Configure `MONGODB_URI`, `JWT_SECRET`, `CLIENT_ORIGIN`, `ADMIN_NAME`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` as service environment variables.
4. Run `npm run seed:admin` once against the production database using the provider's shell/one-off command facility. Never commit `.env`.
5. Confirm `https://YOUR-API/api/health` returns `{ "ok": true, "service": "mini-online-test-api" }`.

### Frontend (Vercel or Netlify)

1. Import the repository and set the project/root directory to `client`.
2. Build command: `npm run build`; output directory: `dist`.
3. Set `VITE_API_URL` to the deployed backend URL ending with `/api` (for example `https://your-api.onrender.com/api`).
4. Set backend `CLIENT_ORIGIN` to the exact deployed frontend origin, without a trailing path.
5. Vercel generally detects Vite automatically. On Netlify, retain the included SPA rewrite configuration or add `/* /index.html 200`.
6. Test sign up/login, all ten questions, refresh-and-resume, timeout, submission, result review, attempt history and admin CRUD on the live URLs.

## Submission checklist

- [ ] Add the deployed frontend URL and backend health URL to this README.
- [ ] Add the GitHub repository URL to the Internshala submission.
- [ ] Confirm there are at least ten active questions in MongoDB.
- [ ] Use a strong, unique production admin password and never put secrets in frontend code.
- [ ] Confirm the `/api/tests/start` response does not contain correct-answer fields.
- [ ] Verify answer autosave and refresh-and-resume before the final recording.
- [ ] Record a 3–5 minute walkthrough with your voice: account creation/login, a test, a result and answer review, history, and admin question management.

## Notes about this combined version

The visual interface and navigation are retained from the premium TestLab frontend. The assessment flow uses the stronger persistent-session pattern: a server-side deadline, saved answer state, one active test per student, server-side scoring, and stored question snapshots for stable result review.
