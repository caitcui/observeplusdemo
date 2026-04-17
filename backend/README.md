# ObservePlus Backend (MongoDB + PostgreSQL)

This backend is split by responsibility:

- MongoDB: user profile data
- PostgreSQL (JSONB): session records and tag suggestion analytics

## Quick Start

1. Copy environment template:

   cp .env.example .env

2. Install dependencies:

   npm install

3. Initialize PostgreSQL schema:

   npm run db:init

4. Start backend:

   npm run dev

Backend default URL: http://localhost:4000

## Main Endpoints

- GET /health
- GET/PUT/PATCH /api/users/me
- GET/POST /api/sessions
- GET/DELETE /api/sessions/:id
- GET /api/tags/suggestions?limit=6

All protected routes require:

- Header x-user-id: <stable user id>
- Header x-api-secret: <API_SHARED_SECRET> (if configured)
