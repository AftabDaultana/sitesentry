<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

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
