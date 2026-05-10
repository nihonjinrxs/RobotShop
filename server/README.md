# RobotShop — Server

Express + TypeScript backend API for the RobotShop inventory management system.

## Tech stack

- **Runtime:** Node.js with ES Modules (`"type": "module"`)
- **Language:** TypeScript 6
- **Framework:** Express 5
- **Database:** PostgreSQL 17 via Prisma 7 ORM with `@prisma/adapter-pg`
- **Auth:** bcryptjs (password hashing), jsonwebtoken (JWT issuance)
- **Validation:** Zod 4
- **Security:** helmet, cors, express-rate-limit
- **Config:** dotenv with typed config module
- **Testing:** Jest 30 + ts-jest + supertest
- **Linting:** ESLint 10 with typescript-eslint
- **Formatting:** Prettier 3

## Architecture

```
src/
├── app.ts          — Express app: middleware stack (helmet, cors, rate-limit, json)
│                     and route definitions
├── config.ts       — Typed configuration loaded from environment variables
├── config.test.ts  — Tests for config module
├── app.test.ts     — Tests for app (health check endpoint)
├── prisma.ts       — Prisma client singleton with driver adapter
├── index.ts        — Server entry point (starts listening)
└── generated/
    └── prisma/     — Auto-generated Prisma client (gitignored)

prisma/
├── schema.prisma   — Database schema (User model + future models)
└── migrations/     — Migration files (created by `prisma migrate dev`)
```

### Middleware stack (in order)

1. `helmet` — security HTTP headers
2. `cors` — cross-origin requests
3. `express.json()` — JSON body parsing
4. `express-rate-limit` — rate limiting (configurable via env vars)

### Current state

- API surface: `GET /api/health` (health check endpoint)
- Database model: single `User` model (id, email, password, name, role, timestamps)
- Auth dependencies installed but not yet wired
- Validation dependencies installed but not yet wired

## Getting started

### Prerequisites

- Node.js 25.9 (see root `.tool-versions`)
- PostgreSQL 17 running locally

### Setup

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your PostgreSQL connection string

# Generate Prisma client and run migrations
npx prisma migrate dev

# Start dev server (hot reload)
npm run dev
```

### Configuration

All configuration is via environment variables (see `.env.example`):

| Variable | Default | Description |
|---|---|---|
| `DATABASE_URL` | — | PostgreSQL connection string |
| `JWT_SECRET` | — | Secret key for JWT signing |
| `PORT` | `3001` | Server listen port |
| `RATE_LIMIT_WINDOW_MS` | `900000` (15 min) | Rate limit window in ms |
| `RATE_LIMIT_MAX` | `100` | Max requests per window |

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with `tsx watch` (hot reload) |
| `npm run build` | Type-check and compile to `dist/` |
| `npm run start` | Run compiled production build from `dist/` |
| `npm run test` | Run Jest test suite (ESM mode) |
| `npm run lint` | Run ESLint on `src/` |
| `npm run format` | Format all source files with Prettier |

## Database

This project uses **Prisma 7** with the `@prisma/adapter-pg` driver adapter.

```bash
# Create a migration after schema changes
npx prisma migrate dev --name describe_change

# Generate Prisma client (auto-run by migrate, or manually)
npx prisma generate

# Open Prisma Studio (GUI)
npx prisma studio

# Reset database (drops and re-runs all migrations)
npx prisma migrate reset
```

The Prisma client is output to `src/generated/prisma/` (gitignored).

### Schema

Current models:

- **User** — `id` (UUID), `email` (unique), `password`, `name`, `role` (default: "member"), `createdAt`, `updatedAt`

## Testing

Tests run with Jest 30 using `ts-jest` with ESM support:

```bash
npm run test          # Run all tests
npm run test -- --watch  # Watch mode
```

Current test coverage:
- Health check endpoint (`GET /api/health`)
- Config module (env var parsing, defaults, validation warnings)

## API routes

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/health` | None | Health check (returns status + timestamp) |

## Code style

- **Single quotes**, **trailing commas**, **100 char width** (Prettier defaults configured)
- TypeScript strict mode enabled
- ES Modules throughout
- ESLint with recommended rules + typescript-eslint
