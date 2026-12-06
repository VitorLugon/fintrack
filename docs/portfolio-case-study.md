# FinTrack portfolio case study

## Project overview

FinTrack demonstrates owner-scoped personal finance records and integer-cent calculations.

## Problem addressed

A Brazilian personal finance tracker needs predictable money calculations and per-user isolation across transactions, budgets and goals.

## Implemented solution

A Next.js app provides monthly views, categorized transactions, budgets by expense category, and savings goals. Every protected read and mutation uses the authenticated user context.

## Technology stack

Next.js App Router, React, TypeScript, Prisma, PostgreSQL, Zod, Recharts and Vitest.

## Architecture

The app uses server actions and queries for protected database access. Financial calculations consume integer-cent amounts. See the [implementation diagram](../README.md#portfolio-architecture).

## Key engineering decisions

Store amounts in integer cents. Validate category ownership and kind and enforce budget uniqueness for owner, period and category.

## Technical challenges

Keep period filters, budget ratios, category compatibility, and authenticated record ownership consistent across reads and mutations.

## Verified results

PORT-02 recorded 36 unit tests passing, a standalone TypeScript pass, ESLint, Prisma generation, and a completed Next.js production build.

## Testing and reliability

Vitest covers financial rules, schema constraints and critical server action authorization. The guarded seed requires an explicitly selected disposable database.

## Screenshots

Screenshots use the running application and a fresh loopback database populated by its guarded demo seed.

- [Monthly finance dashboard with synthetic balances](portfolio-assets/monthly-dashboard.png)

- [Transaction list filtered to expenses](portfolio-assets/filtered-transactions.png)

- [Expense budget utilization with synthetic amounts](portfolio-assets/budget-utilization.png)

- [Savings goals populated by demo data](portfolio-assets/financial-goals.png)

## Known limitations

The app uses manual entry in Brazilian reais. Bank integration remains outside the current workflow. Public deployment is unverified.

## Future improvements

Expand transaction and budget integration tests and verify a controlled deployment before linking it publicly.
