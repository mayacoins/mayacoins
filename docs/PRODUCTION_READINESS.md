# Production readiness checklist

This repository is a scaffold. Do not deploy it as a live financial service.

## Identity and access
- [ ] Email and phone verification
- [ ] MFA and secure recovery
- [ ] Short-lived access tokens or server-side sessions with rotation/revocation
- [ ] Secure, HttpOnly, SameSite cookies; CSRF protections where applicable
- [ ] Password hashing policy and breached-password controls
- [ ] Rate limits, bot controls, lockout and abuse monitoring
- [ ] Role-based access control and privileged-action approvals

## Payments
- [ ] Contract with an appropriately authorised payment partner
- [ ] Merchant onboarding and due diligence
- [ ] Server-side payment-intent creation
- [ ] Verify provider webhook signatures and replay windows
- [ ] Idempotency keys and immutable payment state transitions
- [ ] Refund, dispute, settlement and reconciliation workflows
- [ ] Never treat a UPI deep link, screenshot or client callback as proof of payment
- [ ] Never collect UPI PIN, OTP, banking password or payment-app credentials

## Blockchain and token
- [ ] Verify token contract address, chain ID, source and deployed bytecode
- [ ] Independent contract and infrastructure security review
- [ ] Define custody/non-custody model and key-management controls
- [ ] Transaction simulation, chain confirmations and reorg handling
- [ ] Do not put private keys or seed phrases in browser code or logs
- [ ] Keep blockchain integration disabled until approved

## Operations
- [ ] Secrets manager and key rotation
- [ ] TLS, secure headers, restrictive CORS and network segmentation
- [ ] Centralised logs, metrics, tracing and alerting
- [ ] Encrypted backups and tested restoration
- [ ] Disaster recovery and incident response runbooks
- [ ] Dependency, container and SAST/DAST scanning
- [ ] Penetration test and independent audit
- [ ] Privacy notices, retention/deletion process and consent records
- [ ] Indian legal/tax/compliance review for the exact business activities

## Code-specific warnings
- The API currently binds to loopback for local development.
- CORS is intentionally permissive for local development; restrict it before deployment.
- No user authentication or payment endpoints are implemented yet.
- Health endpoint only confirms the process responds; it does not prove provider or chain connectivity.
