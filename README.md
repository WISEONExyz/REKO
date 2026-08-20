# REKO Frontend

REKO is a React/Vite frontend prototype for a scrap-recycling marketplace. It connects users with collectors, pickup scheduling, drop stations, transparent pricing, wallet activity, and recycling education.

## Technology stack

- React with JSX
- Vite for development and production builds
- JavaScript and local React state
- CSS3 for responsive layouts, cards, gradients, animations, and transitions
- `lucide-react` for interface icons
- Responsive desktop and mobile styling
- PNG artwork used only for the image-led landing visual; interface text and controls are rendered in code

## Run locally

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

## Current frontend experience

### Public pages

- Full-screen REKO landing page
- Animated editable REKO header logo
- Get Started and Request a Pickup routes to user login
- How It Works page
- Collector login/register prototype
- Drop Stations page with search and map-style visual
- Pricing page with indicative recycling rates
- About Us page

### Authenticated user experience

- Email and phone login tabs
- Password visibility toggle
- Google login placeholder
- Welcome-back notification under the login form
- Dashboard with pickup scheduling form
- Emoji-based pickup material selector:
  - 🪙 Metal
  - 🧴 Plastic
  - 🔌 E-Waste
  - 📄 Paper
  - 📦 Other
- Dynamic payout estimate based on material and weight
- Recent pickup requests table
- Nearby drop stations panel
- Floating chatbot launcher
- Clickable notification bell
- My Requests page
- Wallet page
- Rates page with table-style rate rows
- Help page with clickable accordion questions and answers

## Current indicative rates

| Material | Rate |
| --- | ---: |
| Metal | ₦210/kg |
| Plastic | ₦130/kg |
| E-Waste | ₦180/kg |
| Paper | ₦100/kg |

These values are frontend placeholders and should be managed by the backend in production.

## Current stopping point

The frontend is currently an interactive prototype. Navigation and interactions work through local React state, but data is not persistent. Refreshing the browser resets login state, pickup requests, wallet values, notifications, search values, and chatbot state.

No backend, database, real authentication, payment processing, map provider, or notification service is connected yet.

## Recommended backend phase

### 1. Authentication

- User registration and login
- Collector registration and login
- Password reset and session handling
- Protected routes
- Optional Google OAuth

### 2. Database

Create models for:

- Users
- Collectors
- Pickup requests
- Scrap material types
- Drop stations
- Pricing/rate history
- Wallet transactions
- Notifications
- Chat conversations

### 3. API integration

Replace local React state with API calls for:

- Creating and tracking pickup requests
- Loading recent requests
- Loading wallet balance and transactions
- Updating rates
- Searching nearby drop stations
- Reading and dismissing notifications
- Saving collector profiles

### 4. Payments and payouts

- Server-side payout calculations
- Wallet ledger
- Withdrawal requests
- Payment provider integration
- Transaction reconciliation

### 5. Maps and location

- Real map provider integration
- User geolocation
- Station coordinates and directions
- Collector service areas
- Distance calculations

### 6. Production readiness

- Form validation
- API loading and error states
- Empty states
- Accessibility review
- Unit and integration tests
- Environment variables
- Deployment configuration
- Analytics and monitoring

## Project structure

```text
index.html        Vite entry document
src/main.jsx      React components, state, routes, and interactions
src/styles.css    Global styles and responsive layouts
public/           Static frontend assets
README.md         Project documentation
```

## Verification

The current project builds successfully with:

```bash
npm run build
```
## Backend foundation

The project now includes a Node.js/Express API in `server/` alongside the Vite React client.

### Backend stack

- Node.js with native `fetch`
- Express for HTTP routes
- `cors` for the local Vite-to-API connection
- `dotenv` for server-only environment variables
- Google’s official `@google/genai` SDK for the sustainability assistant

Run the API with:

```bash
npm run server
```

The API listens on `http://localhost:8787` by default. Copy `.env.example` to `.env` and fill in credentials locally. `.env` is ignored by Git and must never be committed.

### Current API routes

- `GET /api/health` — basic API health check.
- `POST /api/virtual-accounts` — accepts `name`, `email`, and `reference`, with optional `phone`, `bvn`, and `nin`. It currently returns a deterministic mock account while `WEMA_MOCK=true`.
- `POST /api/chat/sustainability` — accepts `{ "question": "..." }` and only permits sustainability, recycling, reuse, waste, and REKO-service topics. Other topics receive a fixed scope message before Gemini is called.

### Wema virtual-account integration status

The Wema adapter is server-side in `server/services/wemaClient.js`. It supports the subscription key, channel ID, bearer token, configurable base URL, and configurable virtual-account path through environment variables. It is intentionally in mock mode until the Wema portal operation details are available.

The linked Wema developer portal requires API subscription/authentication and channel information. Before switching to live mode, confirm the exact virtual-account operation path, authentication flow, required request fields, and response schema in the subscribed Wema portal. Then set `WEMA_MOCK=false` and the corresponding `WEMA_*` values in `.env`.

No database or account persistence has been added yet. The next backend step is to add a database model for users, virtual accounts, pickup requests, payouts, and Wema webhook events, then validate Wema responses before exposing them to the dashboard.

### Gemini scope and safety

Gemini is called only from the server. The API key is never sent to the browser. The assistant has both a server-side topic gate and a Gemini system instruction limiting it to recycling, waste sorting, reuse, composting, circular economy, sustainability, environmental impact, recycling logistics, and documented REKO services. It must refuse medical, legal, financial, political, coding, relationship, and unrelated general questions.

The current gate is intentionally conservative and keyword-based for this prototype. Before production, add automated scope tests, request logging with sensitive data excluded, rate limiting, abuse monitoring, and stronger intent classification.

### Verification completed

- `npm run build` passes for the React client.
- The API health endpoint passes locally.
- Mock virtual-account creation passes locally.
- Gemini returns a clear configuration error until `GEMINI_API_KEY` is supplied.

### Next backend milestones

1. Obtain and verify Wema sandbox credentials and the exact virtual-account API contract.
2. Replace the mock adapter with the confirmed Wema request/auth mapping.
3. Add persistent storage and migrations.
4. Add user authentication and authorization.
5. Add Wema webhook signature verification and account/payment reconciliation.
6. Connect the React dashboard and chatbot to these API routes.
7. Add automated tests and production deployment configuration.

### Hackathon wallet demo scope

For the hackathon, wallet creation is automatic during signup and uses a mock Wema Wallet Services adapter. The same wallet supports recycling credits and debits. Debit actions are presented as separate user flows such as **Pay Bills**. The current mock API supports:

- `POST /api/wallets` � automatically create a wallet after signup.
- `GET /api/wallets/:walletId` � retrieve wallet and transaction history.
- `GET /api/wallets/:walletId/balance` � retrieve the current balance.
- `POST /api/wallets/:walletId/credit` � simulate a recycling payout.
- `POST /api/wallets/:walletId/debit` � simulate a withdrawal or debit.
- `POST /api/wallets/:walletId/pay-bills` � simulate a bill payment from the wallet.

This is demonstration-only data held in memory and resets when the server restarts. No real Wema credentials or money movement are used. The adapter boundary is where the eventual Wema Wallet Services calls will be connected.

### Testing wallet features from the web app

Run two terminals:

```bash
npm run server
npm run dev
```

Open the Vite URL, choose **Get Started**, and continue through login. Login automatically creates a mock wallet and stores its ID in browser local storage. From the dashboard, **Credit demo payout** credits the estimated pickup payout. The **Wallet** navigation option provides controls to credit a recycling payout, pay a demo bill, or simulate a withdrawal, plus a live balance and transaction list.

The mock service is intentionally in-memory for the hackathon demo. Restarting the API clears the wallet data. No real Wema credentials, bank calls, or money movement are involved.

### Local persistence

The hackathon demo now uses SQLite at `data/reko.sqlite`. Users are identified by their login email, and each user receives one wallet automatically. Wallet balances and transactions persist across refreshes and API restarts. The SQLite database files are ignored by Git and should not be committed.

The demo login calls `POST /api/auth/demo`. Use a different email address to create and test a separate user wallet. Returning with the same email loads the existing user and wallet.

### Quality and local security updates

- Frontend API access now lives in `src/lib/api.js`, with `VITE_API_URL` support.
- Material definitions live in `src/data/materials.js`.
- Demo login returns a session token; wallet routes require that token and verify wallet ownership.
- User, wallet, and transaction IDs use UUID-backed identifiers.
- SQLite persistence and wallet isolation have regression tests:

```bash
npm test
```

This remains demo authentication rather than production identity verification. Production work still requires real user authentication, secure cookies or a proven token service, CSRF protection, rate limiting, audit logging, and Wema webhook verification.

### Collector payout demo

The hackathon flow now includes persisted pickup records:

1. Sign in as a user and create a pickup request.
2. Open **For Collectors** and log in with a collector email.
3. Review the customer material, weight, location, and estimated payout.
4. Enter and save a collector estimate.
5. Click **Release funds**.
6. Sign back in as the customer and open Wallet to see the credited balance and transaction.

The release operation updates the pickup status and credits the customer’s persisted SQLite wallet in one database transaction. The collector view and Wema-style wallet are simulated locally; no real money is moved.

### Collector accounts

Collectors now use a separate `collectors` SQLite table with unique email addresses and salted `scrypt` password hashes. Collector registration and login are separate from customer login:

- `POST /api/collectors/register`
- `POST /api/collectors/login`

Collector sessions receive a collector role. Collector-only pickup routes require that role, while customer wallet routes require a customer role. Plaintext collector passwords are never stored.
