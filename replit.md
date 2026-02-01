# Saree - Fast Food Ordering App

## Overview
A full-stack fast food ordering application with an Arabic RTL interface. Customers can browse the menu, select items, and place orders. There's also an admin panel for managing the menu and orders.

## Project Architecture

### Frontend (Port 5000)
- **Framework**: React 19 with TypeScript
- **Bundler**: Vite
- **Styling**: Tailwind CSS (via CDN)
- **Routing**: React Router DOM (MemoryRouter)
- **Icons**: Lucide React

### Backend (Port 8000)
- **Framework**: FastAPI (Python)
- **Database**: PostgreSQL (via SQLAlchemy with psycopg)
- **Authentication**: Session-based with bcrypt password hashing

## Key Files
- `index.html` / `index.tsx` - Main customer-facing app entry
- `admin.html` / `admin.tsx` - Admin panel entry
- `vite.config.ts` - Vite configuration with proxy to backend
- `backend/app/main.py` - FastAPI application entry
- `backend/app/config.py` - Backend configuration (uses DATABASE_URL env var)

## Environment Variables
- `DATABASE_URL` - PostgreSQL connection string (auto-provided by Replit)
- `ADMIN_USERNAME` - Admin login username (default: admin)
- `ADMIN_PASSWORD` - Admin login password (default: admin123)
- `ALLOWED_ORIGINS` - CORS allowed origins

## Running the App
- **Frontend**: `npm run dev` (runs on port 5000)
- **Backend**: `cd backend && python -m uvicorn app.main:app --host localhost --port 8000`

## API Proxy
The Vite dev server proxies `/api/` requests to the backend at localhost:8000.
