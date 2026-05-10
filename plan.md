# Prototype Plan — Initial MVP

Incremental steps to build a working prototype that can be tested by early users. Each step is small enough to verify, tests stay green, and we commit at each checkpoint.

Scalability concerns are deferred. Focus is on a working end-to-end system with proper tooling, testing, security, and CI/CD.

---

## Phase 0: Project Scaffolding & Tooling

- [x] **0.1 — Initialize frontend** — `npm create vite@latest` with React + TypeScript. Install MUI, Zustand, React Router.
- [x] **0.2 — Initialize backend** — Express + TypeScript project in `server/`. Add Prisma with PostgreSQL driver.
- [ ] **0.3 — Docker Compose** — `docker-compose.yml` with PostgreSQL service. Single command for local DB.
- [ ] **0.4 — Linting & Formatting** — ESLint + Prettier config for both frontend and backend. Add lint/format scripts. Auto-format on save config.
- [ ] **0.5 — Jest setup** — Jest config for backend unit/integration tests. Smoke test (`expect(1).toBe(1)`). Frontend test setup with Vitest + React Testing Library.
- [ ] **0.6 — GitHub Actions CI** — `.github/workflows/ci.yml`: runs on push/PR to main. Steps: install deps, lint, type-check, test (backend + frontend). Fails on any warning/error.
- [ ] **0.7 — Security middleware** — `helmet` for HTTP headers, `express-rate-limit` for basic rate limiting, input validation with `zod`.

## Phase 1: Database Schema & Seed Data

- [ ] **1.1 — Prisma schema** — `Part`, `Tool`, `User`, `Checkout`, `CheckoutLineItem` models. Part: add `consumable` boolean flag (parts may be consumed in a build and never returned). Checkout: transaction header with `memberName`, `purpose`, `createdAt`, `closedAt`. CheckoutLineItem: `itemType` (PART|TOOL), `itemId`, `quantity`, `returnedQuantity`, `status` (CHECKED_OUT|RETURNED|CONSUMED). Run migration.
- [ ] **1.2 — Seed script** — Insert sample parts (screws, motors, wheels) and a demo admin user. Verify data is queryable.

## Phase 2: Authentication & Authorization

- [ ] **2.1 — Auth endpoints** — `POST /api/auth/login` (email/password), `POST /api/auth/register`. JWT issuance. Password hashing with `bcrypt`.
- [ ] **2.2 — Auth middleware** — JWT verification middleware. Protect admin routes. Two roles: `member` and `admin`.
- [ ] **2.3 — Auth tests** — Test login, protected routes, invalid tokens, unauthorized access.

## Phase 3: API — CRUD for Parts & Tools

- [ ] **3.1 — Parts CRUD (admin)** — `GET /api/parts`, `GET /api/parts/:id` (any authenticated user). `POST /api/parts`, `PUT /api/parts/:id`, `DELETE /api/parts/:id` (admin-only). Include `consumable` boolean. Barcode auto-generation on create if not provided. Input validation with zod. Tests for each.
- [ ] **3.2 — Tools CRUD (admin)** — Same pattern. `GET /api/tools`, `GET /api/tools/:id` (any authenticated user). `POST /api/tools`, `PUT /api/tools/:id`, `DELETE /api/tools/:id` (admin-only). Barcode auto-generation. Tests.
- [ ] **3.3 — Barcode lookup** — `GET /api/parts/barcode/:code`, `GET /api/tools/barcode/:code`. Available to all users (scan-to-lookup). Tests.

## Phase 4: Frontend — Skeleton & List Views

- [ ] **4.1 — Layout & Routing** — MUI AppBar, drawer with nav links (Parts, Tools, Checkout, Admin Dashboard). React Router setup. Verify navigation.
- [ ] **4.2 — Auth UI** — Login/Register pages. Token storage. Redirect to login for protected routes.
- [ ] **4.3 — Parts list page** — Fetch from `GET /api/parts`, display in MUI Table. Loading, empty, error states. Verify.
- [ ] **4.4 — Tools list page** — Same pattern with reusable `InventoryTable` component. Verify.

## Phase 5: Frontend — Admin CRUD UI

- [ ] **5.1 — Add Part form (admin)** — MUI form dialog accessible from admin dashboard, POST on submit. Include "Consumable" toggle (parts marked consumable can be checked out permanently). Auto-generate barcode or allow manual entry. Validation. Verify.
- [ ] **5.2 — Edit Part form (admin)** — Pre-filled dialog, PUT on submit. Verify.
- [ ] **5.3 — Delete Part (admin)** — Confirmation dialog, DELETE on confirm. Verify.
- [ ] **5.4 — Same CRUD UI for Tools (admin)** — Reuse patterns. Verify.

## Phase 6: Barcode Scanning & Cart-Based Check-in/Check-out

- [ ] **6.1 — Barcode input component** — Hidden text input capturing HID keyboard scanner input. Fires event with scanned code.
- [ ] **6.2 — Scan-to-lookup** — On scan, look up part/tool by barcode. Show result or "not found".
- [ ] **6.3 — Checkout API** — `POST /api/checkout`: accepts an array of line items, each with `itemType` (PART|TOOL), `itemId`, and `quantity`. Also accepts `memberName` (self-identification) and optional `purpose`. Creates a Checkout header + CheckoutLineItem records. Decrements inventory for each item. Validates sufficient stock. Tests.
- [ ] **6.4 — Return tools API** — `POST /api/checkout/:checkoutId/return`: accepts array of line item IDs with `returnedQuantity` for tools. Marks line items as RETURNED when fully returned. Increments inventory for returned tools. Tools must always be returned — no consume option. Tests.
- [ ] **6.5 — Return/Consume parts API** — `POST /api/checkout/:checkoutId/parts`: accepts array of line item IDs with `returnedQuantity` and optional `action` (RETURN or CONSUME). Consumable parts may be returned OR consumed (permanently removed from inventory). Non-consumable parts must be returned. Tests.
- [ ] **6.6 — Checked-out items query API** — `GET /api/checkouts/active/:memberName`: returns all currently CHECKED_OUT line items for a member, grouped by type (tools, consumable parts, non-consumable parts). Includes item details (name, barcode, checkout date, purpose). Tests.
- [ ] **6.7 — Cart-based checkout UI** — Scan or search to add items to a checkout cart. Set quantity per item. Review cart, provide member name and optional purpose, confirm. Supports mixing parts and tools in a single transaction. Verify end-to-end.
- [ ] **6.8 — My Checked-Out Items page** — Unified view showing all items a person currently has checked out across all their open checkouts. Three sections: tools, non-consumable parts, consumable parts. Toggle to hide consumable parts from view. Return/consume inline with quantity input. Verify flow in browser.
- [ ] **6.9 — Checkout history page** — Table of recent checkouts. Expand to see line items with per-item status (CHECKED_OUT, RETURNED, CONSUMED). Filterable by member, date, status.

## Phase 7: Search & Filter

- [ ] **7.1 — Backend search** — `GET /api/parts?q=searchterm`. Prisma `contains` query on name, category, barcode. Same for tools. Tests.
- [ ] **7.2 — Frontend search bar** — Debounced input filtering the list. Verify.
- [ ] **7.3 — Category filter** — Filter parts/tools by category. Verify.

## Phase 8: Admin Dashboard

- [ ] **8.1 — Dashboard page** — Counts: total parts/tools, currently checked-out items, low-stock items. MUI cards/stats grid.
- [ ] **8.2 — Low stock indicators** — Highlight items below minimum threshold in list views (color badge, icon).

## Phase 9: Security Hardening & CI/CD Pipeline

- [ ] **9.1 — Audit logging middleware** — Log all CRUD + checkout operations with timestamp, user, action, target.
- [ ] **9.2 — Input sanitization** — `xss-clean` or equivalent, CORS configuration for production.
- [ ] **9.3 — Environment validation** — Validate required env vars at startup (DB URL, JWT secret, etc.).
- [ ] **9.4 — GitHub Actions — Deploy** — `.github/workflows/deploy.yml`: deploy backend + frontend to Render on push to main. Smoke test deployed URL.
- [ ] **9.5 — Security scan** — Add `npm audit` or `snyk` to CI pipeline.
- [ ] **9.6 — GitHub branch protection** — Configure branch protection rules for `main`: PR required, CI must pass, no direct pushes.

## Phase 10: Deployment & Prototype Release

- [ ] **10.1 — Render setup** — Create Render Web Service (backend) and Static Site (frontend). Configure env vars. Verify deployment.
- [ ] **10.2 — Production database** — Render PostgreSQL or managed DB. Run migrations on deploy.
- [ ] **10.3 — Smoke tests** — Verify deployed app: health check, login, list parts, scan barcode, checkout flow.
- [ ] **10.4 — Prototype release** — Tag v0.1.0. Share with early testers.

---

## Deferred to Post-MVP

The phases below extend the prototype into a full-featured application. Each phase builds on the prior one and follows the same pattern: write tests, run full suite, lint, verify in browser.

---

## Phase 11: OIDC Authentication

- [ ] **11.1 — Install & configure Passport.js** — Add `passport`, `passport-google-oauth20`, `passport-github2` to backend. Define OIDC strategy configs.
- [ ] **11.2 — OIDC endpoints** — `GET /api/auth/google`, `GET /api/auth/google/callback`, same for GitHub. JWT issuance on success.
- [ ] **11.3 — Frontend OIDC buttons** — "Sign in with Google" and "Sign in with GitHub" buttons on login page. Redirect to provider.
- [ ] **11.4 — Link OIDC to existing accounts** — Allow linking OIDC providers to existing email/password accounts. Tests.
- [ ] **11.5 — Session migration** — Existing users continue working; OIDC is additive. Verify both auth methods coexist.

## Phase 12: Location Hierarchy

- [ ] **12.1 — Location model** — Prisma `Location` model with `id`, `name`, `parentId` (self-referencing), `zone`. Migration.
- [ ] **12.2 — Location CRUD API** — `GET /api/locations`, `POST /api/locations`, `PUT /api/locations/:id`, `DELETE /api/locations/:id`. Tree serialization (nested children). Tests.
- [ ] **12.3 — Migrate parts/tools** — Add `locationId` FK to Part and Tool. Existing free-text `location` becomes fallback. Migration script.
- [ ] **12.4 — Hierarchical location picker** — MUI TreeView or cascading dropdown for selecting location on part/tool forms. Verify in browser.
- [ ] **12.5 — Location breadcrumb on item detail** — Display full path (e.g. "Hardware Wall > Bins > A7"). Verify.

## Phase 13: Purchase Orders & Shipment Receiving (Admin)

All endpoints and UI in this phase require admin authentication.

- [ ] **13.1 — PurchaseOrder model** — Prisma schema: `vendor`, `orderDate`, `cost`, `status`, `trackingNumbers` (json/array), `receiptUrl`. Line items as embedded or related model. Migration.
- [ ] **13.2 — PO CRUD API** — `POST /api/purchases`, `GET /api/purchases`, `GET /api/purchases/:id`, `PUT /api/purchases/:id`. Admin-only. Zod validation. Tests.
- [ ] **13.3 — Receive shipment endpoint** — `POST /api/purchases/:id/receive`. Admin-only. Adds received items to inventory. Supports partial receipts. Tests.
- [ ] **13.4 — Tracking number management** — `PUT /api/purchases/:id/tracking`. Admin-only. Add/update tracking number(s). Tests.
- [ ] **13.5 — PO frontend** — Admin dashboard: list POs, create/edit PO form, receive shipment button, tracking number input. Verify end-to-end.

## Phase 14: Carrier Tracking Integration

- [ ] **14.1 — Carrier API clients** — Modules for USPS, UPS, FedEx, Amazon tracking APIs. Configurable API keys per carrier.
- [ ] **14.2 — Tracking endpoint** — `GET /api/shipments/:carrier/:tracking` — fetch status and ETA from carrier API. Tests with mock responses.
- [ ] **14.3 — Frontend tracking display** — Show shipment status and ETA on PO detail page. Auto-refresh or manual refresh button. Verify.
- [ ] **14.4 — Tracking error handling** — Graceful fallback if carrier API is unreachable or tracking number is invalid.

## Phase 15: Receipt OCR/Ingest

- [ ] **15.1 — Receipt upload endpoint** — `POST /api/purchases/:id/receipt` — accept image/PDF, store in cloud storage (or local disk for MVP). Tests.
- [ ] **15.2 — OCR pipeline** — Integrate Tesseract.js or third-party OCR API. Extract line items: name, quantity, price. Associate with purchase.
- [ ] **15.3 — Review extracted data UI** — Admin reviews OCR results, corrects mistakes, confirms import into PO line items. Verify.
- [ ] **15.4 — Cost basis tracking** — Store `unitCost` on received line items. Update inventory cost calculations.

## Phase 16: Notifications

- [ ] **16.1 — Notification preferences model** — Prisma `NotificationSetting`: userId, method (email/SMS/in-app), lowStockAlerts, etc. Migration.
- [ ] **16.2 — In-app notifications** — Backend: notification queue/table. Frontend: notification bell icon, dropdown list, mark-as-read. Tests.
- [ ] **16.3 — Email notifications** — Integrate Nodemailer or SendGrid. Send low-stock alerts on configurable schedule. Tests with mock transport.
- [ ] **16.4 — SMS notifications** — Integrate Twilio or similar. Low-stock SMS alerts. Tests with mock client.
- [ ] **16.5 — Escalation logic** — If item is critically low (below 50% of threshold), send to all admins. Configurable escalation rules.

## Phase 17: Export (CSV/PDF)

- [ ] **17.1 — CSV export endpoint** — `GET /api/parts/export/csv`, `GET /api/tools/export/csv`. Stream response. Tests.
- [ ] **17.2 — PDF export endpoint** — `GET /api/parts/export/pdf`, `GET /api/tools/export/pdf`. Use PDF generation library (jsPDF on frontend or PDFKit on backend). Tests.
- [ ] **17.3 — Usage report export** — `GET /api/checkouts/export/csv` — checkout history report. Tests.
- [ ] **17.4 — Frontend export buttons** — Download buttons on parts, tools, and checkout history pages. Verify.

## Phase 18: Tool Maintenance Schedules

- [ ] **18.1 — MaintenanceSchedule model** — Prisma schema: `toolId`, `intervalDays`, `lastMaintenance`, `nextDue`, `notes`, `assignedTo`. Migration.
- [ ] **18.2 — Maintenance CRUD API** — `GET /api/tools/:id/maintenance`, `POST /api/tools/:id/maintenance`, `PUT /api/maintenance/:id`, `DELETE /api/maintenance/:id`. Tests.
- [ ] **18.3 — Overdue/upcoming indicators** — Highlight tools with maintenance due or overdue in tool list. Verify.
- [ ] **18.4 — Maintenance history on tool detail** — Timeline view of past maintenance events. Record who performed it. Verify.

## Phase 19: Label Printer Integration (Admin)

All endpoints and UI in this phase require admin authentication.

- [ ] **19.1 — Printer configuration (admin)** — Admin settings page: printer type (Zebra, Brother, generic), connection (USB, network IP), label template.
- [ ] **19.2 — Print endpoint (admin)** — `POST /api/print/barcode` — generate barcode image, send to configured printer. Support raw ZPL/EPL for thermal printers. Admin-only. Tests.
- [ ] **19.3 — Print button on item detail (admin)** — "Print Label" button on part/tool detail page. Admin-only. Verify with label printer or PDF preview.
- [ ] **19.4 — Batch print (admin)** — Select multiple items and print labels in one job. Admin-only. Verify.

## Phase 20: Offline Mode with Sync

- [ ] **20.1 — Service Worker** — Register service worker for caching API responses and static assets.
- [ ] **20.2 — IndexedDB cache** — Cache parts, tools, checkouts locally. Use when network is unavailable.
- [ ] **20.3 — Offline write queue** — Queue checkouts, check-ins, edits when offline. Sync to server when connection restores. Conflict resolution strategy.
- [ ] **20.4 — Connection status indicator** — UI banner showing online/offline status. Pending sync count indicator.
- [ ] **20.5 — Sync conflict resolution** — Server-wins or last-write-wins strategy. Notify user of conflicts on sync. Verify end-to-end with network toggle.
