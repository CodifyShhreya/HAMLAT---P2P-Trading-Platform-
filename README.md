# HAMLAT P2P Ecosystem — Modular Frontend

A modular Next.js App Router frontend with dashboard, P2P marketplace, trading preview, portfolio, analytics, multi-chain network status and settings.

## Run locally
```bash
cd web
npm install
npm run dev
```
Open http://localhost:3000. Verify with `npm run typecheck` and `npm run build`.

## Vercel
Import the GitHub repository and set **Root Directory** to `web`. Framework: Next.js. Build: `npm run build`; install: `npm install`.

## Structure
- `web/app`: route pages and root layout
- `web/components/layout`: shell and navigation
- `web/components/dashboard`: cards and portfolio widgets
- `web/components/marketplace`: listings, filters, order preview
- `web/components/charts`: illustrative chart component
- `web/components/network`: chain status UI
- `web/components/common`: shared components
- `web/hooks`: reusable React hooks
- `web/lib`: demo fixtures
- `web/services`: replaceable data adapters
- `web/types`: TypeScript domain models
- `web/styles`: global design system

**Scope:** UI prototype only. It uses sample data and does not connect wallets, execute trades, custody assets, process payments, deploy contracts or provide escrow. Network statuses and charts are illustrative. Real-value functionality requires separate backend engineering, security review and legal/compliance assessment. Never put private keys, seed phrases or privileged credentials in browser code.
