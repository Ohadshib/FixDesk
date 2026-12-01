# FixDesk

Remote IT support platform for individuals and small businesses.

## Product scope
- Hebrew-first customer portal and guided issue intake.
- Technician reviews and approves each request before payment.
- Hosted payment links; no card data stored by FixDesk.
- Remote support only, with explicit customer consent.

## Development roadmap
1. React + TypeScript frontend prototype.
2. Authenticated technician dashboard and ticket database.
3. Payment provider integration and server-side verification.
4. Privacy, access control, testing and deployment.

## Security
Never commit secrets, customer records or payment credentials. Demo data only until authentication and authorization are implemented.

Status: early development; not ready for production.


## Run locally
Requires Node.js 22 or later. Run `npm install`, then `npm run dev`. Use `npm run build` to type-check and build.

This prototype uses in-memory demo tickets only. The admin view is intentionally unauthenticated and must not be used for real customer data. No payment integration or remote access is active.
