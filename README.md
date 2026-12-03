# FinTrack

FinTrack is a personal finance tracker for recording income and expenses, checking monthly spending against a budget and tracking savings goals.

## Implemented

- Sign-in and sign-out with a server-validated session and protected routes.
- Income and expense transactions with create, edit and delete flows and period, type and category filters.
- User-defined income and expense categories with deactivation and rules for preserving historical transactions.
- Monthly dashboard with income, expenses, balance, spending by category, recent transactions and budget alerts.
- Monthly expense budgets and savings goals with progress and status updates.

## Architecture and financial rules

Next.js App Router handles pages and forms. Server actions and queries validate input and scope financial records to the authenticated user's `userId`. Prisma and PostgreSQL enforce relational constraints, including one budget per user, category and month. Transactions require positive amounts and compatible categories owned by the same user.

Monetary fields use integer cents in PostgreSQL. A value such as R$ 10.50 is stored as `1050`. Shared functions calculate monthly balances, expense totals, budget usage and goal progress from these values.

## Stack and local setup

Node.js 22.20+, npm, Next.js, React, TypeScript, Prisma, PostgreSQL, Tailwind CSS, Zod, Recharts and Vitest.

```bash
cd fintrack
npm ci
cp .env.example .env
# Set DATABASE_URL, DIRECT_URL and AUTH_SECRET for local development.
npx prisma generate
npx prisma migrate dev
npm run dev
```

Open `http://localhost:3000`. To seed demo records, apply migrations to a disposable PostgreSQL database named `fintrack_demo`. Set `DEMO_DATABASE_URL` to that database for the seed command and run `npx prisma db seed` outside production. See the [application README](fintrack/README.md) for environment variables, database setup and the development-only demo account.

## Quality and status

Run `npm test`, `npm run lint`, `npx tsc --noEmit` and `npm run build` from `fintrack/`. Existing tests cover monetary rules, schema validation and authorization in server actions.

The personal-finance MVP is implemented. It uses manual entry and displays values in Brazilian reais. Public registration, bank integration and automatic statement import are outside the implemented scope. A public deployment URL remains unverified.

- [Architecture](fintrack/docs/ARCHITECTURE.md) and [database model](fintrack/docs/DATABASE_MODEL.md)
- [Financial rules](fintrack/docs/FINANCIAL_RULES.md) and [roadmap](fintrack/docs/ROADMAP.md)

## Portfolio evidence

PORT-02 recorded 36 unit tests passing, a standalone TypeScript pass, ESLint, Prisma generation, and a completed Next.js production build.

The app uses manual entry in Brazilian reais. Bank integration remains outside the current workflow. Public deployment is unverified.

[Read the case study and screenshot inventory](docs/portfolio-case-study.md).

![Monthly finance dashboard with synthetic balances](docs/portfolio-assets/monthly-dashboard.png)

## Portfolio architecture

```mermaid
flowchart LR
  UI[React dashboards, forms and filters] --> App[Next.js server queries and actions]
  App --> Auth[Session and record ownership]
  Auth --> Rules[Zod and integer-cent financial rules]
  Rules --> Prisma[Prisma with node-postgres]
  Prisma --> DB[(PostgreSQL: transactions, budgets and goals)]
  Tests[Vitest rules, authorization and seed guards] --> Rules
```
