# my-job-pat-check

Full-stack job dashboard with React + TypeScript frontend and Express + MongoDB backend.

## Features
- JWT login with MongoDB user storage
- Job tracker (create, edit, delete, status updates)
- Status filters, search, sort, and stats bar
- JSON/CSV import-export for job data backup
- Live jobs section and board quick links
- Light/dark theme toggle

## Tech Stack
- Frontend: React, TypeScript, Vite, Tailwind CSS
- Backend: Express, TypeScript, Mongoose
- Auth: JWT + bcrypt password hashing
- Database: MongoDB

## Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

## Environment Setup

Create `server/.env` from `server/.env.example` and fill values:

```bash
MONGO_URI=mongodb://localhost:27017/jobdash
PORT=4000
VITE_ALLOWED_ORIGIN=http://localhost:3000
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
```

Important:
- Seed user is read from `server/src/config/seed-user.json`.
- Password from that JSON is hashed with bcrypt before storage.
- Never commit real secrets or real credentials.

## Install

```bash
npm install
npm install --prefix server
```

## Run

Start frontend and backend together:

```bash
npm run dev:all
```

Default URLs:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:4000`

## Auth Flow
- On server start, user data from `server/src/config/seed-user.json` is upserted in MongoDB.
- Login endpoint: `POST /api/auth/login`
- Protected endpoints: all `/api/jobs/*` routes require `Authorization: Bearer <token>`.

## Scripts

Root:
- `npm run dev` - start frontend
- `npm run dev:server` - start backend
- `npm run dev:all` - start both
- `npm run build` - build frontend
- `npm run build:server` - build backend
- `npm run lint` - lint frontend + backend

Server:
- `npm run dev --prefix server`
- `npm run build --prefix server`
