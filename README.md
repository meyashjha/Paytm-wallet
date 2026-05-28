# PayTM Clone (Turborepo)

A full-stack wallet experience with sign up/sign in, on-ramp deposits, P2P transfers, and transaction history. Built with Next.js, NextAuth, Prisma, and Postgres, with a webhook service that simulates bank confirmations.

## What is inside

Apps
- [apps/user-app](apps/user-app): main wallet UI (Next.js App Router) on port 3000
- [apps/docs](apps/docs): docs or marketing site on port 3001
- [apps/bank-webhook](apps/bank-webhook): Express webhook simulator on port 3003

Packages
- [packages/orm](packages/orm): Prisma client + schema for Postgres
- [packages/store](packages/store): Redux Toolkit store and user slice
- [packages/ui](packages/ui): shared React UI components
- [packages/eslint-config](packages/eslint-config): shared lint rules
- [packages/typescript-config](packages/typescript-config): shared tsconfig presets

## Core flows

- Credentials auth with NextAuth for sign up and sign in
- Add money flow creates an on-ramp transaction and confirms via webhook
- P2P transfers with balance checks and a transfer ledger
- Dashboard and transaction history views

## Data model (Prisma)

User, Balance, OnRampTransaction, p2pTransfer, Merchant

## Environment

Required env vars:
- `DATABASE_URL`
- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_BANK_URL`

## Development

```bash
npm install
npm run dev
```

Run a single app (optional):

```bash
npm run dev -- --filter=user-app
npm run dev -- --filter=docs
npm run dev -- --filter=bank-webhook
```

## Useful commands

```bash
npm run build
npm run lint
npm run check-types
```
