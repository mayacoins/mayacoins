# MAYA COIN — Production Foundation

A production-oriented monorepo foundation for MAYA COIN using:
- Web: Next.js App Router, React, TypeScript
- API: Rust, Axum, Tokio
- Database: PostgreSQL + SQLx migrations
- Smart-contract workspace: Solidity (BNB Smart Chain compatible)
- Future desktop client: Tauri 2 can be added later and will call the same API.

**This is a foundation, not a launch-ready financial product.** Live payments, custody, token transfers, production authentication hardening, legal approvals, provider onboarding, audits, and deployment configuration are intentionally not enabled.

## Brand asset
The supplied MAYA COIN logo is installed at `apps/web/public/maya-coin-logo.png`.

## Repository layout

```text
maya-coin/
├── apps/
│   ├── web/                 # Next.js customer + merchant web app
│   └── api/                 # Rust Axum API
├── contracts/               # Solidity workspace placeholder
├── infra/
│   └── docker/              # Local database setup
├── docs/                    # Architecture and security notes
├── docker-compose.yml
└── .env.example
```

## Requirements
- Node.js 22+
- pnpm 9+
- Rust stable
- Docker Desktop / Docker Engine

## Run locally

1. Copy environment templates:

```bash
cp .env.example .env
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
```

2. Start PostgreSQL:

```bash
docker compose up -d postgres
```

3. Start the Rust API:

```bash
cd apps/api
cargo run
```

4. In another terminal, start the website:

```bash
cd apps/web
pnpm install
pnpm dev
```

Open `http://localhost:3000`. API health endpoint: `http://localhost:8080/health`.

## Current safe defaults
- Payment provider mode is `mock`; mock payment operations are not exposed as real payment collection.
- Blockchain mode is `disabled`.
- No private keys, seed phrases, UPI PINs, OTPs, or bank credentials belong in this app.
- The browser never receives provider secret keys or blockchain signing keys.
- Never enable live payment or crypto features until the relevant provider contracts, legal review, security review, and operational controls are complete.

## Before production
See `docs/PRODUCTION_READINESS.md`. In particular, add and test secure session management, MFA, rate limits, email/phone verification, webhook signature validation, idempotency, reconciliation, monitoring, backups, incident response, independent security audits, and India-specific legal/compliance controls.

## Important
The previous Remix deployment attempt was not confirmed successful. This repository does not assume that the MAYA token contract is deployed. Verify the contract address and chain independently before enabling any on-chain feature.
