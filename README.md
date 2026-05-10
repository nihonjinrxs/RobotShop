# RobotShop

An inventory management system for robotics competition teams to track parts and tools with barcode scanning capabilities.

**Status: Work in progress.** This project is in early development. Expect breaking changes.

## Getting started

### Prerequisites

- Node.js (see `.tool-versions` for the current version)
- npm

### Setup

```bash
# Install frontend dependencies
cd client && npm install
# Install backend dependencies
cd server && npm install
```

### Project structure

```
client/       — React + TypeScript frontend (Vite)
server/       — Express + TypeScript backend (Prisma + PostgreSQL)
```

### Scripts

```bash
# Frontend (client/)
npm run dev      # Start dev server
npm run build    # Type-check and build for production
npm run lint     # Run ESLint

# Backend (server/)
npm run dev      # Start dev server with hot reload
npm run build    # Type-check and compile
npm run test     # Run tests
npm run lint     # Run ESLint
```
