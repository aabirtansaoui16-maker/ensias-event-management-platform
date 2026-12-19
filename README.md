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






## 🚀 ENSIAS Event Platform – Setup Guide

Follow these steps to get the project running locally.

### 1. Clone the repository (first time only)

Open your terminal and run:

```bash
git clone git@github.com:aabirtansaoui16-maker/ensias-event-management-platform.git
```

Enter the project folder:

```bash
cd ensias-event-management-platform
```

### 2. Get the latest version

If you just cloned the project, it is already on the latest default branch. Otherwise, if you already have the repository:

```bash
git switch main
git pull origin main
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

```bash
cp backend/.env.example backend/.env
```

### 5. Start the database

Make sure Docker Desktop is running, then execute:

```bash
docker compose up -d
```

Check that PostgreSQL is running:

```bash
docker compose ps
```

The PostgreSQL container should show `healthy`.

### 6. Start the backend

Open a terminal in the project root:

```bash
npm run dev:backend
```

Backend: [http://localhost:3000](http://localhost:3000)

### 7. Start the frontend

Open a second terminal in the project root:

```bash
npm run dev:frontend
```

Frontend: [http://localhost:5173](http://localhost:5173)

---

## 🔄 How to pull future updates

Whenever someone merges new changes into `main`, synchronize your local project:

```bash
git switch main
git pull origin main
```

If you are working on your own feature branch, update it with the latest `main` like this:

```bash
git switch main
git pull origin main
git switch feature/your-feature-name
git merge main
```

Resolve any conflicts if Git reports them.

## 🌿 Git rules

- Never commit directly to `main`.
- Create a separate branch for each task.
- Push your branch and create a Pull Request.
- Wait for review before merging.
- Don't run Prisma migrations yet; we'll agree on the shared database schema first.

If you encounter an error during setup, send the exact terminal output in the group.
