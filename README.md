# Real-Time Leaderboard System (Backend)

A scalable real-time leaderboard backend system built using Node.js, Express, Prisma, PostgreSQL, Redis, and Socket.IO. The system allows users to compete in games, submit scores, and view real-time leaderboards efficiently using Redis Sorted Sets.

## Features

* User Authentication (JWT-based)
* Role-Based Access Control
  * Admin & User roles (email-domain based)
* Game Management (Admin only)
* Score Submission & History
* Real-Time Leaderboards
* Efficient Ranking using Redis Sorted Sets
* Socket.IO Live Updates
* Global & Game-specific Leaderboards

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Node.js, Express |
| Database | PostgreSQL |
| ORM | Prisma |
| Cache / Ranking | Redis (Sorted Sets) |
| Real-Time | Socket.IO |
| Auth | JWT |
| Testing | Postman |
| Runtime | Node.js v20+ |

        |

## Project Structure
```
src/
│── config/
│   ├── prisma.js
│   └── redis.js
│
│── controllers/
│   ├── auth.controller.js
│   ├── game.controller.js
│   ├── score.controller.js
│   └── leaderboard.controller.js
│
│── middleware/
│   ├── auth.middleware.js
│   └── admin.middleware.js
│
│── routes/
│   ├── auth.routes.js
│   ├── game.routes.js
│   ├── score.routes.js
│   └── leaderboard.routes.js
│
│── services/
│   └── leaderboard.service.js
│
│── server.js
│── app.js
```

## Authentication & Roles

* Users register & login using email and password
* Admin role is assigned automatically based on email domain

**Example**
```
admin@example.com → ADMIN
user@gmail.com    → USER
```

This approach is suitable for controlled academic environments.

## Game Management (Admin)

* Only admins can create games
* Games are referenced using `gameId` when submitting scores

## Leaderboard Logic (Redis)

Redis Sorted Sets are used for leaderboard storage:

* `ZINCRBY` → Update user score
* `ZRANGE / ZREVRANGE` → Fetch top players
* `ZREVRANK` → Get user rank
* `ZSCORE` → Get user score

**Redis Keys Used**
```
leaderboard:global
leaderboard:game:{gameId}
```

## API Endpoints

### Auth

| Method | Endpoint |
|--------|----------|
| POST | /api/auth/register |
| POST | /api/auth/login |

### Games (Admin)

| Method | Endpoint |
|--------|----------|
| POST | /api/games |

### Scores

| Method | Endpoint |
|--------|----------|
| POST | /api/scores |
| GET | /api/scores/me |
| GET | /api/scores/game/:gameId |
| GET | /api/scores/game/:gameId/top |

### Leaderboards

| Method | Endpoint |
|--------|----------|
| GET | /api/leaderboard/global |
| GET | /api/leaderboard/top |
| GET | /api/leaderboard/me/rank |
| GET | /api/leaderboard/me/score |

## Real-Time Updates

* Score submission publishes Redis events
* Socket.IO broadcasts leaderboard updates to connected clients
* Enables live ranking changes without refresh

## Testing

* API testing done using Postman
* Environment variables used for JWT & user IDs
* Automated chaining of requests

## Setup Instructions

### 1. Clone Repository
```bash
git clone <repo-url>
cd leaderboard-system
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables

Create `.env` file:
```env
DATABASE_URL=postgresql://user:password@localhost:5432/leaderboard
JWT_SECRET=your_secret_key
REDIS_URL=redis://localhost:6379
ADMIN_DOMAINS=@example.com
```

### 4. Setup Database
```bash
npx prisma migrate dev
npx prisma generate
```

### 5. Start Redis
```bash
redis-server
```

### 6. Run Server
```bash
npm run dev
```