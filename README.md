# AC Duct Manufacturing Software – Full Project Plan (MVP – 1 Month)

> **Client Location:** Dubai  
> **Tax:** Only VAT (no GST)  
> **Platforms:** Web App (React.js), Mobile App (Flutter), Backend API (Node.js), Authentication (Auth0 or similar)  
> **Goal:** Replace manual process (inquiry → tag list → quotation → PO → raw material → production → delivery → invoice → reports) with a single integrated system.  
> **Duration:** 1 Month (MVP – Phase 1)

---

## 1. Business Workflow Understanding

1. **Customer Inquiry**  
   - Customer calls / emails / visits.  
   - Sales team collects **project details**: site name, contact, required ducts, sizes, thickness, insulation, accessories, etc.

2. **Tag List Creation**  
   - Engineer / designer prepares **tag list** (each tag = duct piece / fitting with size, gauge, quantity, material type).  
   - Tag list approved internally.

3. **Quotation Generation**  
   - System calculates **material cost + labour + overhead + margin**.  
   - Generates quotation (PDF) and emails / shares to customer.

4. **Customer PO (Purchase Order)**  
   - Customer sends PO based on quotation.  
   - Sales team creates **Sales Order** in system linked to quotation.

5. **Material Purchase for Production**  
   - From Sales Order, system creates **Material Requirement**.  
   - Purchase team sends **Purchase Orders to suppliers** (GI sheet, insulation, angle, accessories, etc.).

6. **Production & Job Cards**  
   - Production team gets **job card / cutting list** from system.  
   - Tracks status: Planning → Cutting → Fabrication → Assembly → QC.

7. **Delivery & Invoice**  
   - Delivery challan (DC) generated.  
   - After delivery, system generates **Invoice with VAT**.  
   - Payment tracking (basic in MVP).

8. **Reports & Exports**  
   - Daily / Weekly / Monthly reports: inquiries, quotations, orders, production, invoices, outstanding.  
   - Export to **PDF / Excel / TXT**.  
   - Dashboard for management.

---

## 2. Scope of Work (Phase 1 – MVP)

### 2.1 Web Application (React.js)

**Main users:** Admin, Sales, Purchase, Production, Accounts, Management.

Key modules:

1. **Authentication & User Management**
   - Login / logout using Auth0 or custom JWT auth.  
   - Roles: `Admin`, `Sales`, `Purchase`, `Production`, `Accounts`, `Management`.  
   - Permissions per role.

2. **Master Data**
   - Customers  
   - Suppliers  
   - Materials (GI sheet, insulation, accessories, etc.)  
   - Products / Duct types  
   - VAT percentage (configurable; default as per Dubai law)  
   - Units of measurement.

3. **Inquiry Management**
   - Create / edit / view inquiries.  
   - Attach **project details** and files (drawings, BOQ, etc.).  
   - Status: `New`, `In Review`, `Tag List Ready`, `Quoted`, `Lost`, `Won`.

4. **Tag List Module**
   - Add tags for each inquiry:  
     - Tag no, description, size, gauge, qty, material, remarks.  
   - Bulk upload via Excel (Phase 2) – OPTIONAL for MVP if time permits.  
   - Auto-calc total area / weight (basic formulas).

5. **Quotation Module**
   - Generate quotation from tag list.  
   - Cost calculation:  
     - Material cost (from master)  
     - Labour cost per area or per piece  
     - Overhead percentage  
     - Profit margin  
   - Apply **VAT** on total.  
   - Generate **PDF quotation** with company branding (logo, address, terms & conditions).  
   - Email quotation from system (Phase 2 – optional) or download & send manually.

6. **Sales Order & Client PO**
   - Convert accepted quotation to **Sales Order**.  
   - Store customer PO number, PO date, PO file upload (PDF / image).  
   - Lock quotation values used for PO.

7. **Purchase & Supplier Management**
   - Auto-create **Material Requirement** from Sales Order.  
   - Create **Purchase Order to suppliers**:  
     - Supplier name, items, quantity, rate, expected delivery date.  
   - PO PDF generation & export.

8. **Production Module (Basic)**
   - Job card for each sales order with summary of tags.  
   - Simple status tracking per order: `Planning`, `Cutting`, `Fabrication`, `Ready for Dispatch`, `Delivered`.  
   - Future: detailed tracking per tag (Phase 2).

9. **Delivery & Invoicing**
   - Create **Delivery Challan (DC)** from sales order.  
   - Generate **Invoice** (PDF) from DC / Sales Order:  
     - Item summary  
     - Subtotal  
     - VAT  
     - Grand total  
   - Invoice export to **PDF / Excel / TXT**.  
   - Basic payment status: `Unpaid`, `Partially Paid`, `Paid`.

10. **Reports & Dashboard**
   - **Daily / Weekly / Monthly** data for:
     - Inquiries received  
     - Quotations sent  
     - Conversion (won / lost)  
     - Sales orders & value  
     - Invoices & collection status  
   - Export all reports to **PDF / Excel / TXT**.  
   - Simple dashboard charts (bar, line) for top-level KPIs.

11. **Settings**
   - Company profile (name, address, logo, TRN number, etc.).  
   - VAT % (configurable).  
   - Default quotation terms & invoice footer.  
   - User management.

---

### 2.2 Mobile App (Flutter)

**Main users:** Sales team & Management (for MVP).

Scope for 1-month MVP:

1. **Login** (same auth as web via API).
2. **Inquiry View & Create (Lite)**  
   - Sales team can quickly create new inquiry on site.  
   - Add basic details (customer, project name, contact, remarks).
3. **View Tag List & Quotation Status**  
   - List of inquiries & their status.  
   - View quotation amount and status (`Pending`, `Sent`, `Accepted`, `Rejected`).
4. **Daily / Weekly / Monthly Summary for Management**  
   - Simple dashboard showing count & value (inquiries, quotations, orders, invoices).  
   - Filters by date.
5. **Offline-first (Phase 2)** – optional; for MVP we use online only.

---

## 3. Technical Architecture (High Level)

1. **Frontend (Web)**  
   - React.js (TypeScript preferred for better safety).  
   - UI library: Material UI / Ant Design / Tailwind CSS.  
   - State management: Redux Toolkit / React Query for API cache.

2. **Mobile App**  
   - Flutter (Dart).  
   - Uses same REST APIs as web.

3. **Backend API**  
   - Node.js with Express / NestJS.  
   - RESTful APIs for all modules.  
   - JSON communication.

4. **Database**  
   - PostgreSQL / MySQL (relational DB).  
   - ORM: Prisma / Sequelize / TypeORM.

5. **Authentication & Authorization**  
   - Auth0 (or similar) for secure login & JWT tokens.  
   - Role-based access control.

6. **File Storage**  
   - Cloud storage (e.g., AWS S3 / Azure Blob / GCP Storage) for PDFs & uploads.  
   - File links stored in DB.

7. **Reporting & Export**  
   - Server-side PDF generation (e.g., pdfkit / puppeteer).  
   - Excel export using libraries (e.g., exceljs).  
   - TXT export (CSV / plain text).

8. **Deployment**  
   - Backend + web on cloud (AWS / Azure / DigitalOcean / any VPS).  
   - CI/CD basic pipeline.  
   - Flutter app as APK (Android) – store or direct install.  
   - SSL (HTTPS) enabled.

---

## 4. Data Model – High Level Entities

- **User** (id, name, email, role, status)  
- **Customer** (id, name, address, contact, TRN, etc.)  
- **Supplier** (id, name, address, contact)  
- **Material** (id, name, category, unit, rate, supplier, etc.)  
- **Inquiry** (id, customer_id, project_name, status, created_by, created_at)  
- **InquiryAttachment** (id, inquiry_id, file_url, type)  
- **TagListItem** (id, inquiry_id, tag_no, description, size, gauge, qty, material_id, area, weight)  
- **Quotation** (id, inquiry_id, quotation_no, date, subtotal, vat, total, status)  
- **SalesOrder** (id, quotation_id, po_no, po_date, status)  
- **SalesOrderItem** (id, sales_order_id, description, qty, rate, amount)  
- **PurchaseOrder** (id, supplier_id, so_id, po_no, date, status)  
- **PurchaseOrderItem** (id, purchase_order_id, material_id, qty, rate, amount)  
- **ProductionJob** (id, sales_order_id, status, start_date, end_date)  
- **DeliveryChallan** (id, sales_order_id, dc_no, date)  
- **Invoice** (id, dc_id or so_id, invoice_no, date, subtotal, vat, total, payment_status)  
- **Payment** (id, invoice_id, amount, date, mode)  
- **ReportSnapshot (optional)** for caching heavy reports.

---

## 5. 1-Month Timeline (4 Weeks) – Detailed Plan

### Week 1 – Requirements, Design & Backend Skeleton

**Goal:** Finalize requirements + design, set up architecture, start backend core.

**Tasks:**
- Detailed meeting with client to confirm:  
  - Exact fields in inquiry, tag list, quotation, PO, invoice.  
  - VAT percentage, invoice format, quotation format.  
  - User roles & permissions.  
  - Reporting requirements & sample Excel/PDF formats.
- Prepare **UI wireframes** for:  
  - Login, Dashboard, Inquiry, Tag List, Quotation, PO, Invoice, Reports pages.  
- Finalize tech stack and deployment choice.  
- Set up **Git repo**, CI basic, and environments (dev / staging).  
- Create backend project structure (Node.js):  
  - Auth, Users, Customers, Suppliers, Materials, Inquiries.  
- Set up database schema and migrations.  
- Integrate Auth0 / JWT basics.

**Deliverables to client end of Week 1:**
- Approved wireframes / UI flow (PDF / Figma).  
- ER diagram / data model overview.  
- Live dev URL (basic login + empty dashboard).

---

### Week 2 – Core Modules (Inquiry → Tag List → Quotation)

**Goal:** Complete full flow up to quotation PDF.

**Tasks:**
- **Web (React):**  
  - Inquiry list & create/edit screens.  
  - Tag list screen (add/edit tags).  
  - Quotation screen with cost calculation.  
- **Backend:**  
  - APIs for inquiries, tag lists, quotations.  
  - Cost calculation logic (configurable formulas).  
  - VAT calculation.  
  - Quotation number auto-generation.
- **PDF:**  
  - Quotation PDF template with logo, company details, VAT, terms.  
  - Download & email-ready output.

**Testing & Review:**
- Internal testing of inquiry → tag list → quotation flow.  
- Demo to client and collect feedback; adjust formulas & layout.

**Deliverables end of Week 2:**
- Working web flow: Inquiry → Tag List → Quotation (PDF).  
- Demo instance for client.

---

### Week 3 – PO, Production, Delivery & Invoicing

**Goal:** Complete order processing & basic production + invoicing.

**Tasks:**
- **Sales Order & Client PO:**  
  - Convert quotation to Sales Order.  
  - Add client PO details, upload PO file.
- **Purchase Orders:**  
  - Material requirement generation (simple – based on tag list total).  
  - Create Purchase Orders to suppliers.  
  - PO PDF export.
- **Production Module:**  
  - Simple job card generation.  
  - Update production status per order.
- **Delivery & Invoice:**  
  - Delivery challan creation (DC PDF).  
  - Invoice creation from DC / SO.  
  - VAT invoice PDF export (as per Dubai rules template from client).  
  - Basic payment status.

**Deliverables end of Week 3:**
- Web app supports full process: Quotation → Sales Order → PO to Suppliers → Job Card → DC → Invoice.  
- All main PDFs working (Quotation, PO, DC, Invoice).

---

### Week 4 – Reports, Mobile App, Polishing & UAT

**Goal:** Reporting, Flutter app (MVP), polish, and UAT.

**Tasks:**
- **Reports & Dashboard (Web):**  
  - Daily / Weekly / Monthly reports for inquiries, quotations, orders, invoices.  
  - Filters by date, customer, status.  
  - Export to PDF, Excel, TXT.  
  - Simple dashboard charts.
- **Mobile App (Flutter – MVP):**  
  - Login via API.  
  - View list of inquiries & their status.  
  - Create new inquiry with basic details.  
  - Management dashboard (summary numbers & charts).
- **Performance & Security:**  
  - Basic API optimization.  
  - Role-based access check.  
  - Logging & error handling.
- **UAT (User Acceptance Testing):**  
  - Deploy to staging for client.  
  - Fix UAT bugs.  
  - Prepare production deployment plan & minimal training docs.

**Deliverables end of Week 4:**
- Web app ready for production with all MVP modules.  
- Flutter app (Android) for internal use (APK).  
- Documentation: user guide (basic), API overview, deployment notes.

---

## 6. Reporting & Data Download Details

Client can **view and download data** in multiple frequencies:

1. **Daily Reports**
   - Inquiries, quotations, orders, invoices created today.  
   - Production status of all active jobs.

2. **Weekly Reports**
   - Summary by week (e.g., total inquiries, total quotation value, total invoice value).  
   - Top customers by value.

3. **Monthly Reports**
   - Sales performance month-wise.  
   - Invoice + VAT summary for accounting.  
   - Outstanding payments.

**Export Formats:**
- **PDF** – nicely formatted reports.  
- **Excel** – detailed line items for further analysis.  
- **TXT/CSV** – for integration with other systems.

---

## 7. VAT Handling (Dubai Specific)

- System supports **configurable VAT %** (e.g., 5% – client to confirm).  
- VAT applied on taxable items only.  
- Quotations & invoices show:  
  - Subtotal (before VAT)  
  - VAT amount  
  - Grand total  
- Company TRN number and VAT details printed as per UAE requirement.  
- Monthly VAT report: list of all taxable invoices and total VAT collected (exportable to Excel).

---

## 8. Quality, Security & UX Considerations

1. **UX / UI**
   - Clean, modern dashboard.  
   - Simple forms with validation and error messages.  
   - Consistent fonts, colors, spacing.

2. **Performance**
   - Pagination & filters on all list pages.  
   - Indexing in DB for heavy tables.

3. **Security**
   - HTTPS, secure password handling.  
   - Role-based access (e.g., only Accounts can edit invoices, only Admin can manage users).  
   - Audit fields (created_by, updated_by, timestamps).

4. **Backup & Recovery**
   - Daily DB backup plan (cloud snapshot).  
   - Versioning for important documents (quotations, invoices).

---

## 9. Phase 2 – Future Enhancements (After MVP)

- Detailed production tracking per tag / per machine.  
- Barcode / QR code-based tracking for ducts.  
- Stock & inventory management with live stock levels.  
- Advanced analytics & forecasting.  
- Client portal for customers to log in and see their project status.  
- Email & WhatsApp integration for sending quotations & invoices.  
- Multi-language support (English + Arabic).

---

## 10. Summary for Client

- **End-to-end solution** from inquiry to invoice specially designed for **AC duct manufacturing** workflow.  
- **Integrated web and mobile apps** so your sales, purchase, production, and accounts teams use the same data.  
- **Dubai-ready VAT invoices and reports**, no GST.  
- All important documents (quotation, PO, DC, invoice, reports) can be **downloaded in PDF, Excel, and TXT** formats.  
- Phase 1 (1 month) delivers a complete working MVP; Phase 2 can extend production and analytics features as needed.

> This document is prepared to clearly show the full plan, timeline, and features to ensure client confidence and satisfaction.

