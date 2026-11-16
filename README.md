# SiteSentry

**Website Intelligence, Auditing & Lead Generation Platform**

SiteSentry is a full-stack application designed to discover business websites, analyze their technical and visual quality, identify improvement opportunities, and organize potential clients into a lead management system.

This project serves as a comprehensive portfolio piece demonstrating full-stack architecture, background job processing, web scraping, and browser automation.

## Architecture

The project uses a decoupled architecture with two independent applications in a single repository:

- **`/backend`**: NestJS, Node.js, TypeScript, Prisma, PostgreSQL
- **`/frontend`**: Next.js (App Router), React, TypeScript, Tailwind CSS

## Prerequisites

Ensure you have the following installed:

- Node.js (v26.x or later)
- npm (v12.x or later)
- Docker Desktop (for PostgreSQL, Redis, and MinIO)

## Local Development

Because the frontend and backend are independent, you must run them in separate terminals.

### 1. Backend

```powershell
cd backend
npm install
npm run start:dev
```

The API will run at http://localhost:3000.

### 2. Frontend

```powershell
cd frontend
npm install
npm run dev
```

The frontend will run at http://localhost:3001.

## Planned Features

- Authentication & multi-tenancy (Organizations)
- Business and website discovery via Google Places API
- Automated Lighthouse audits
- Playwright-based design and usability analysis
- Website quality scoring and lead opportunity detection
- Background job processing with Redis and BullMQ
- PDF and CSV report generation
