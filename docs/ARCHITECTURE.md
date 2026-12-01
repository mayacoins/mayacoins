# Architecture

## Trust boundaries
- Next.js is the public presentation layer.
- Rust/Axum owns business rules and server-side integrations.
- PostgreSQL stores application records.
- Payment providers are external, authorised partners; provider secrets remain server-side.
- BNB Chain integration is a separate adapter and stays disabled until contract deployment is verified.

## Future modules
- `identity`: verification, MFA, session lifecycle and account recovery.
- `merchants`: merchant onboarding, roles, API credentials and reporting.
- `payments`: provider adapters, payment intents, signed webhooks, refunds and reconciliation.
- `wallet`: wallet connection and transaction tracking; custody requires a separate reviewed design.
- `chain`: chain configuration, contract registry, receipt/indexer verification.
- `notifications`: email/SMS/push delivery.
- `admin`: role-based operational controls and case management.

## Tauri 2 later
A Tauri 2 desktop client should consume the same authenticated API. Do not duplicate payment or wallet business logic in the desktop client.
