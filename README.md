# RobotShop

An inventory management system for robotics competition teams to track parts and tools with barcode scanning capabilities.

**Status: Work in progress.** This project is in early development. Expect breaking changes.

## Prerequisites

- **Node.js** 25.9 (see `.tool-versions`; [vfox](https://vfox.dev) or [asdf](https://asdf-vm.com) recommended)
- **npm**
- **PostgreSQL** 17 (local install or Docker container)

## Quick start

```bash
# Install dependencies
cd client && npm install
cd ../server && npm install

# Set up the database
cp server/.env.example server/.env
# Edit server/.env with your PostgreSQL connection string, then:
cd server
npx prisma migrate dev

# Start both (in separate terminals)
cd client && npm run dev    # http://localhost:5173
cd server && npm run dev    # http://localhost:3001
```

## Project structure

```
├── client/       — React + TypeScript frontend (Vite)
│   ├── src/
│   │   ├── components/   — Reusable UI components
│   │   ├── pages/        — Route-level page components
│   │   ├── store/        — Zustand state stores
│   │   ├── App.tsx       — Router definition
│   │   ├── theme.ts      — MUI theme configuration
│   │   └── main.tsx      — Entry point
│   ├── README.md
│   └── package.json
├── server/       — Express + TypeScript backend (Prisma)
│   ├── src/
│   │   ├── app.ts        — Express app setup with middleware
│   │   ├── config.ts     — Typed configuration module
│   │   ├── prisma.ts     — Prisma client singleton
│   │   └── index.ts      — Server entry point
│   ├── prisma/
│   │   └── schema.prisma — Database schema
│   ├── README.md
│   └── package.json
├── requirements.md       — Project requirements
├── techstack.md          — Technology stack documentation
├── plan.md               — Implementation plan & checkpoint tracking
└── AGENTS.md             — Agent/developer workflow instructions
```

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript 6, Vite 8 |
| UI library | MUI 9 (Material-UI), Emotion |
| State management | Zustand 5 |
| Routing | React Router 7 |
| Backend | Node.js, Express 5, TypeScript 6 |
| Database | PostgreSQL 17 via Prisma 7 ORM |
| Auth | bcryptjs + jsonwebtoken |
| Validation | Zod 4 |
| Security | helmet, cors, express-rate-limit |
| Testing | Jest 30 + ts-jest + supertest (backend) |
| Linting | ESLint 10 + Prettier 3 |

## Scripts

### Frontend (`client/`)

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR (port 5173) |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build locally |

### Backend (`server/`)

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with hot reload (port 3001) |
| `npm run build` | Type-check and compile TypeScript |
| `npm run start` | Run compiled production build |
| `npm run test` | Run Jest test suite |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |

## Documentation

- [Requirements](requirements.md)
- [Technology stack](techstack.md)
- [Implementation plan](plan.md)
- [Client README](client/README.md) — frontend architecture and dev info
- [Server README](server/README.md) — backend architecture and dev info
