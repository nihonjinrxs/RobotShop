# Prototype Plan

Incremental steps to build a working prototype. Each step is small enough to verify in a browser, tests stay green, and we commit at each checkpoint.

---

## Phase 0: Project Scaffolding

- [ ] **0.1 — Initialize frontend project** — `npm create vite@latest` with React + TypeScript template. Install MUI, Zustand, React Router. Verify `npm run dev` serves a blank page.
- [ ] **0.2 — Initialize backend project** — Express + TypeScript project in `server/`. Add Prisma with PostgreSQL. `prisma db push` connects and creates tables. Verify with a health-check endpoint.
- [ ] **0.3 — Docker Compose for local DB** — `docker-compose.yml` with a PostgreSQL service. Single command to spin up the database for local dev.

## Phase 1: Schema & Seed Data

- [ ] **1.1 — Define Prisma schema** — `Part`, `Tool`, `User`, `Checkout` models. Run migration. Verify tables exist in the database.
- [ ] **1.2 — Seed script** — Insert sample parts (screws, motors, wheels) and a demo user. Verify seed runs and data is queryable.

## Phase 2: API — Read

- [ ] **2.1 — GET /api/parts** — Express route returning all parts from Prisma. Write a Jest test. Verify with curl/browser.
- [ ] **2.2 — GET /api/parts/:id** — Single part lookup. Write test. Verify.
- [ ] **2.3 — GET /api/tools** — Same pattern for tools. Write test. Verify.

## Phase 3: Frontend — Skeleton & List View

- [ ] **3.1 — Layout & Routing** — MUI `AppBar`, sidebar/drawer with links to Parts, Tools, Checkout. React Router setup. Verify navigation works in browser.
- [ ] **3.2 — Parts list page** — Fetch from `GET /api/parts`, display in MUI `Table`. Show loading spinner, empty state, error state. Verify in browser.
- [ ] **3.3 — Tools list page** — Same pattern. Reusable `InventoryTable` component. Verify.

## Phase 4: API — Create, Update, Delete

- [ ] **4.1 — POST /api/parts** — Create a new part. Validate input. Write tests. Verify with curl.
- [ ] **4.2 — PUT /api/parts/:id** — Update a part. Write tests. Verify.
- [ ] **4.3 — DELETE /api/parts/:id** — Delete a part. Write tests. Verify.
- [ ] **4.4 — Same CRUD for /api/tools** — Reuse patterns. Write tests. Verify.

## Phase 5: Frontend — Add, Edit, Delete

- [ ] **5.1 — Add Part form** — MUI form dialog, POST on submit. Verify in browser.
- [ ] **5.2 — Edit Part form** — Pre-filled dialog, PUT on submit. Verify.
- [ ] **5.3 — Delete Part** — Confirmation dialog, DELETE on confirm. Verify.
- [ ] **5.4 — Same CRUD UI for Tools** — Reuse patterns. Verify.

## Phase 6: Barcode Scanning

- [ ] **6.1 — Barcode input component** — A hidden text input that captures HID keyboard scanner input. Fires event with scanned code. Verify by typing into it.
- [ ] **6.2 — Scan-to-lookup** — On scan, look up part/tool by barcode. Show result or "not found". Verify with a test barcode from seed data.
- [ ] **6.3 — Scan-to-checkout flow** — Scan item, select user, confirm checkout. Verify end-to-end in browser.

## Phase 7: Check-in / Check-out

- [ ] **7.1 — POST /api/checkout** — Backend: create a Checkout record, mark item as checked out. Write tests. Verify.
- [ ] **7.2 — POST /api/checkin** — Backend: close the Checkout record, mark item available. Write tests. Verify.
- [ ] **7.3 — Checkout UI** — "Check Out" button on item detail. User selector. Verify flow in browser.
- [ ] **7.4 — Check-in UI** — "Check In" button on checked-out items. Verify flow in browser.
- [ ] **7.5 — Checkout history page** — Table of recent checkouts with status. Verify.

## Phase 8: Search & Filter

- [ ] **8.1 — Backend search endpoint** — `GET /api/parts?q=searchterm`. Prisma `contains` query. Write tests. Verify.
- [ ] **8.2 — Frontend search bar** — Debounced input filtering the parts/tools list. Verify in browser.
- [ ] **8.3 — Category filter** — Filter by category/type. Verify.

## Phase 9: Dashboard & Reports (Stretch)

- [ ] **9.1 — Dashboard page** — Counts of total parts, checked-out items, low stock alerts. MUI cards or stats grid.
- [ ] **9.2 — Low stock indicators** — Flag parts below minimum threshold. Show badge or color in list.

---

### Rules for each step
1. Write tests **before or alongside** implementation code.
2. Run the full test suite after each step — all tests must pass (green).
3. Verify in the browser after each frontend step.
4. Commit after every checkbox (or pair of small related checkboxes).
