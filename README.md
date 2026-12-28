# X COFFEE LAB

Premium specialty coffee storefront starter built with Next.js App Router, TypeScript, Tailwind CSS, Prisma and PostgreSQL.

## Included
- Premium dark editorial storefront, responsive navigation and product presentation.
- Shop catalog with category filters, search and price sorting.
- Product detail pages and browser-persisted demo cart.
- Checkout form that records a **pending local demo order only**.
- Admin dashboard demo view for orders placed in the same browser.
- PostgreSQL / Prisma schema, seed data, product API and transactional order-creation API.
- Thai Baht formatting and international shipping-address fields.

## Important implementation status
This package is a runnable starter/MVP, not a production-certified commerce system.
The public pages use seeded sample catalog data. Cart and demo admin orders use browser localStorage.
The admin page has a deliberately labelled demo-only browser login and is **not secure**.
The order API is a database-backed example endpoint, but it is not yet connected to the checkout UI or an authenticated admin workflow.
No payment provider is configured; no payment is collected or marked paid.
Before accepting real orders, implement server-side sessions, secure admin authorization, rate limiting, CSRF/origin protections, shipping/tax rules, email notifications, payment webhooks, and end-to-end tests.

## Requirements
- Node.js 20+
- PostgreSQL 14+

## Run locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and set `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and a long random `AUTH_SECRET`.
3. Create the database in PostgreSQL.
4. Generate Prisma client and create the initial migration:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   npm run db:seed
   ```
5. Start:
   ```bash
   npm run dev
   ```
6. Open http://localhost:3000

## Demo admin access
The front-end demo admin page uses:
- Email: `admin@xcoffeelab.com`
- Password: `demo-admin`

This is only a visual/local demonstration. Do not deploy this login or expose the page as a real admin system. Production authentication must be implemented server-side.

## Environment variables
See `.env.example`. Never commit `.env` or payment secrets.

## Next production steps
1. Replace demo catalog data with Prisma-backed server queries.
2. Implement secure session authentication and role-protected admin APIs.
3. Connect cart and checkout to server APIs; never trust client prices or stock.
4. Add a Thailand-supported payment provider and verify signed webhooks server-side.
5. Configure domestic/international shipping rates, taxes and order emails.
6. Add automated tests, logging, backups, monitoring and deployment secrets.
