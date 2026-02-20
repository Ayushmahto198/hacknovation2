# Emergency Patient QR-Based Health Information System

Production-ready full-stack web application for managing patient health information and emergency QR access.

## Tech Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB (Mongoose)
- Auth: JWT + role-based authorization
- Files: Multer (PDF/Image uploads)
- QR: qrcode

## Project Structure
- `backend/` Express API server
- `frontend/` React app

## Setup

### Prerequisites
- Node.js 18+
- MongoDB running locally or hosted

### Backend
1. `cd backend`
2. `cp .env.example .env`
3. Update `.env` values (Mongo URI, JWT secret, BASE_URL, PUBLIC_BASE_URL)
4. `npm install`
5. `npm run dev`

### Frontend
1. `cd frontend`
2. `cp .env.example .env`
3. Update `VITE_API_URL` if needed
4. `npm install`
5. `npm run dev`

## Seed First Super Admin
Make a POST request to create the first super admin:

```bash
curl -X POST http://localhost:5000/api/auth/super-admin/seed \
  -H "Content-Type: application/json" \
  -d '{"name":"System Owner","email":"owner@example.com","password":"StrongPass123","secret":"change_me"}'
```

Then login at `/login` with the created email/password.

## Public Emergency Page
Each patient QR code points to:

```
/ emergency /:publicId
```

This page is accessible without login and shows emergency medical data.

## Documentation
- API reference: `API.md`
- Environment variables: `backend/.env.example`, `frontend/.env.example`

