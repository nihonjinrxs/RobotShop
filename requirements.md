# Project Requirements

## Overview
An inventory management system for robotics competition teams to track parts and tools with barcode scanning capabilities.

## Core Features

### 1. Inventory Management
- Track parts and tools with unique identifiers (barcodes/RFID)
- **Barcode assignment**: Generate and print barcode labels for parts/tools; support manual barcode entry and auto-generated unique barcodes
- **Label printer integration**: Interface with a local or network barcode label printer to print generated barcodes directly from the admin UI
- Check-in/check-out functionality for tools and parts:
  - **Self-identification**: Members checking out items must provide their name or identifier at checkout
  - **Intended use/purpose**: Optional field (e.g., "Drive base assembly", "Practice field wiring") recorded at checkout
  - All checkouts are recorded in audit logs and available in usage reports
- Maintain current inventory levels and **physical shop locations** (e.g., "Bin A7", "Shelf 3, Drawer 2", "Cabinet behind the drill press") so any team member can find items
- **Location hierarchy**: Optionally organize locations by zone/section (e.g., "Hardware Wall > Bins > A7") via a hierarchical location tree
- Track usage history and assignment to team members/projects
- **Low stock thresholds**: Configurable minimum stock levels per part; highlight items below threshold in admin UI

### 2. API
- RESTful CRUD endpoints for parts and tools:
  - `POST /api/parts`, `GET /api/parts`, `GET /api/parts/:id`, `PUT /api/parts/:id`, `DELETE /api/parts/:id`
  - `POST /api/tools`, `GET /api/tools`, `GET /api/tools/:id`, `PUT /api/tools/:id`, `DELETE /api/tools/:id`
- Lookup by barcode: `GET /api/parts/barcode/:code`, `GET /api/tools/barcode/:code`
- Purchase order and shipment receiving endpoints:
  - `POST /api/purchases`, `GET /api/purchases`, `GET /api/purchases/:id`, `PUT /api/purchases/:id`
  - `POST /api/purchases/:id/receive` — mark received and add items to inventory
  - `POST /api/purchases/:id/receipt` — upload receipt image/PDF for OCR processing
  - `PUT /api/purchases/:id/tracking` — add/update tracking number
- Shipment tracking endpoint:
  - `GET /api/shipments/:carrier/:tracking` — fetch status and ETA from carrier API (supports USPS, UPS, FedEx, Amazon)
- Authentication-protected endpoints (JWT-based)

### 3. User Interface
- Touch-optimized interfaces for:
  - Toolbox station (check-in/check-out tools)
  - Parts bin station (manage parts inventory)
  - **Admin dashboard** (authenticated): manage parts/tools inventory, view low stock, process purchase orders and shipments
- Barcode scanner integration for fast item identification
- **Admin CRUD screens**: Forms to create/edit parts and tools with fields for name, category, quantity, barcode, low-stock threshold, and location (selected from a hierarchical location tree or entered as free text)
- **Location lookup**: Scan an item's barcode to see its exact shop location on screen
- Responsive design for various screen sizes

### 4. Reporting
- Real-time inventory levels for parts and tools
- Usage reports (who checked out what and when)
- Low stock alerts for parts requiring reorder
- Tool maintenance schedules and history
- Export capabilities (CSV, PDF)

### 5. Notifications
- Automated alerts when parts fall below minimum thresholds
- Configurable notification methods:
  - Email notifications
  - SMS/text message notifications
  - In-app alerts
- Escalation notifications for critical low-stock items

### 6. User Management
- Two roles: **member** (default, unauthenticated) and **admin** (authenticated)
- OIDC authentication supporting GitHub and Google identity providers
- Admin users can manage inventory, process purchases, and access admin dashboard
- Activity logging for audit trails

### 7. Purchase & Shipment Management
- Create and track purchase orders for parts and tools
- Record purchase details: vendor, order date, cost, line items
- **Receipt OCR/ingest**: Upload an image or PDF of a receipt to auto-populate purchase line items via OCR
- **Tracking numbers**: Add one or more tracking numbers to a purchase
- **Carrier integration**: Query shipment status and estimated arrival from USPS, UPS, FedEx, and Amazon via their tracking APIs
- **Receive shipments**: When a purchase arrives, add received items to inventory with a single action
- Support partial receipts (a purchase may ship in multiple boxes)
- Track inventory cost basis (cost per unit on received items)

## Technical Requirements

### Platform
- Primary: Web application accessible via modern browsers
- Hardware integration: Support for USB/Bluetooth barcode scanners
- Touch-optimized interfaces for tablet/kiosk deployment

### Data Storage
- Central cloud database for real-time synchronization
- Data persistence and backup strategies
- Offline capability with sync when connection restored

### Performance
- Fast response times for barcode scanning (<1 second)
- Support for multiple concurrent users
- Efficient handling of large inventories (1000+ items)

### Security
- Secure authentication and authorization
- Data encryption in transit and at rest
- Role-based access to sensitive functions
- Audit trail for all inventory transactions

## Non-Functional Requirements

### Usability
- Intuitive interface requiring minimal training
- Clear visual feedback for scan success/failure
- Accessibility considerations for diverse users

### Reliability
- High availability with minimal downtime
- Graceful degradation during network issues
- Data integrity and consistency guarantees

### Scalability
- Ability to grow with team inventory (from hundreds to thousands of items)
- Support for multiple teams/organizations if needed
- Easy addition of new part/tool types and categories

## Success Criteria
- 90% reduction in time spent on manual inventory tracking
- Zero lost tools due to improved check-in/check-out process
- 50% reduction in emergency parts orders due to proactive low-stock alerts
- Positive user feedback from team members during competition season