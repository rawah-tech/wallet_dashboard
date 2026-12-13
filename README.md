# Wallet Dashboard

A **React 19 + TypeScript** wallet interface built with **Vite 7**. It demonstrates dashboard presentation, beneficiaries, transaction history, and a simulated transfer workflow using local React state and a mock API.

> **Portfolio/demo only:** No money moves, no banking service is connected, and no user authentication or payment security is implemented. Do not enter real account details or treat displayed balances as real funds.

## Features

- **Dashboard** at `/`: displays an AED wallet balance, recent mock transactions, a balance-privacy toggle, and beneficiary/transaction counts.
- **Transfer** at `/transfer`: beneficiary selection, amount entry, and a confirmation interface backed by a simulated request.
- **Transactions** at `/transactions`: a transaction table with statuses such as `SUCCESS`, `PENDING`, and `FAILED`.
- **Shared state**: `WalletProvider` exposes actions and the `walletReducer` updates balances, loading states, errors, beneficiaries, and transaction history.
- **Mock network behavior**: artificial delays demonstrate loading and error UI without a real server.

## Tech stack

| Layer | Technology |
| --- | --- |
| UI | React 19, TypeScript and CSS |
| Build | Vite 7 and TypeScript 5.9 |
| Routing | React Router 7 (browser history) |
| State | React Context, `useReducer`, and action helpers |
| Data | Local mock API in `src/services/wallet.api.mock.ts` |

## Run locally

Install Node.js and npm, then in the repository root:

```bash
npm ci
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173/`. No environment variables, backend, database or API keys are required.

## Quality checks and build

```bash
npm run lint
npm run build
npm run preview
```

`npm run build` performs TypeScript project checks before Vite bundles the frontend into `dist/`. `npm run preview` serves that build locally. The repository does **not** currently include an automated test suite; these commands are not a substitute for tests.

## Project structure

```text
src/
  app/                    App entry, browser router, and styles
  context/
    Wallet.types.ts       Wallet/transaction/beneficiary contracts
    WalletReducer.ts      Pure reducer and balance rules
    WalletProvider.tsx    Shared state and async action helpers
  pages/
    dashboard/            Balance cards and recent activity
    transfer/             Transfer form and confirmation
    transactions/         Status and transaction table
  services/
    wallet.api.mock.ts    Mock beneficiaries, transactions, and transfers
  ui/
    common/               Reusable buttons, cards, modal
    layout/               Navigation and page layout
```

## How the demo data works

- The app begins with a **mock AED 1,250 balance**, no loaded beneficiaries, and no fetched transactions. The provider loads sample data from the mock service.
- `fetchTransactions()` and `fetchBeneficiaries()` introduce simulated latency.
- `sendTransfer()` delays a request and randomly returns a simulated **SUCCESS (approximately 80%) or FAILED (approximately 20%)**. This nondeterminism is intentional for the demo; it should be controlled or injected in automated tests.
- The reducer subtracts amounts for `SUCCESS` and `PENDING` transactions, not `FAILED` transactions. This is an example UI business rule, **not real settlement or accounting logic**.
- State lives in memory. Changes are not reliably saved across page reloads, and sample data can reload in its original form.
- Since routing uses browser history, a static hosting provider must serve `index.html` for unknown paths (such as `/transfer`), or direct/deep links will fail.

## Current limitations and next steps

This is a **frontend prototype**, not a banking application. It does not include real authentication, an API/database, persistence, concurrency control, fraud checks, transaction reconciliation, accessibility auditing, or end-to-end tests. Sensible next steps would be deterministic service tests, reducer tests, accessible form validation, and integration with a properly secured backend.
