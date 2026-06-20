# Digital Personality Mirror (MVP)

Futuristic behavioral analytics platform (MERN + AI-ready architecture) focused on self-awareness, not diagnosis.

## Implemented in this MVP

- JWT auth with httpOnly refresh cookie rotation and protected API routes
- Daily reflection journal with behavioral sentiment heuristics
- Typing behavior session tracking (speed, pauses, hesitation, backspace ratio)
- Analytics dashboard API and interactive frontend charts
- Ethical response framing via disclaimer messaging
- Optional OpenAI/Gemini integration for richer journal/report language
- Optional SMTP integration for password reset emails

## Project structure

- `client` - React + Vite dashboard
- `server` - Node.js + Express + MongoDB API

## Backend setup

1. Copy `server/.env.example` to `server/.env`
2. Provide secure secrets and MongoDB URI
3. Set `CLIENT_APP_URL` for password reset links
4. Optional: add SMTP credentials for reset emails
5. Optional: add `OPENAI_API_KEY` or `GEMINI_API_KEY` for live AI summaries
6. Run:
   - `cd server`
   - `npm run dev`

## Frontend setup

1. Copy `client/.env.example` to `client/.env` (optional if API runs on port 5000)
2. Run:
   - `cd client`
   - `npm run dev`

## API routes

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`
- `GET /api/auth/csrf-token`
- `GET /api/auth/me` (auth)

## Security notes

- Cookie-auth endpoints use double-submit CSRF protection (`csrfToken` cookie + `x-csrf-token` header).
- Password reset uses expiring single-use hashed tokens.
- `GET /api/journals` (auth)
- `POST /api/journals` (auth)
- `GET /api/typing` (auth)
- `POST /api/typing` (auth)
- `GET /api/analytics/dashboard` (auth)

## Ethical guideline

All generated insights are behavioral interpretations and **not** medical or psychological diagnoses.

## Testing

- Backend tests:
  - `cd server`
  - `npm test`
