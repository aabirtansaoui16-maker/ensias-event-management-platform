# ENSIAS Event Management Platform

A web platform for managing ENSIAS events, activities, locations, and participant engagement.

## Tech Stack

- Frontend: React, TypeScript, Vite
- Backend: NestJS, TypeScript
- Database: PostgreSQL
- ORM: Prisma 7
- Local environment: Docker Compose

## Prerequisites

- Node.js
- npm
- Docker Desktop (running)

## Getting Started

### 1. Clone the repository

    git clone git@github.com:aabirtansaoui16-maker/ensias-event-management-platform.git
    cd ensias-event-management-platform

### 2. Install dependencies

    npm install

### 3. Configure environment variables

    cp backend/.env.example backend/.env

### 4. Start PostgreSQL

    docker compose up -d

Check database status:

    docker compose ps

### 5. Start the backend

    npm run dev:backend

Backend: http://localhost:3000

### 6. Start the frontend

In a second terminal:

    npm run dev:frontend

Frontend: http://localhost:5173

## Database

Stop PostgreSQL:

    docker compose down

**Warning:** The following command deletes the local database and all its data:

    docker compose down -v

## Git Workflow

- Never commit directly to main.
- Create a feature branch for each task.
- Push your branch and open a Pull Request.
- Merge into main after review.

Example:

    git switch main
    git pull origin main
    git switch -c feature/your-feature-name
