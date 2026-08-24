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
  - ðŸª™ Metal
  - ðŸ§´ Plastic
  - ðŸ”Œ E-Waste
  - ðŸ“„ Paper
  - ðŸ“¦ Other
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
| Metal | â‚¦210/kg |
| Plastic | â‚¦130/kg |
| E-Waste | â‚¦180/kg |
| Paper | â‚¦100/kg |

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
- Groq OpenAI-compatible chat completions for the Fashola sustainability assistant

Run the API with:

```bash
npm run server
```

The API listens on `http://localhost:8787` by default. Copy `.env.example` to `.env` and fill in credentials locally. `.env` is ignored by Git and must never be committed.

### Current API routes

- `GET /api/health` â€” reports that the API is running in local mock-wallet mode.
- `POST /api/auth/demo` â€” creates or loads a demo customer and automatically creates one persistent SQLite wallet.
- `POST /api/chat/sustainability` â€” accepts `{ "question": "..." }` and only permits sustainability, recycling, reuse, waste, and REKO-service topics. Groq is called server-side when `GROQ_API_KEY` is configured.
- Wallet routes support balance lookup, credits, debits, bills, and transaction history.
- Collector routes support pickup estimates and releasing demo funds into a customer wallet.

The wallet and transaction flow is intentionally local and simulated for the hackathon. No bank API, virtual-account provider, credentials, or real money movement is connected.
### Groq scope and safety

Groq is called only from the server. The Groq API key is never sent to the browser. The assistant has both a server-side topic gate and a Groq system instruction limiting it to recycling, waste sorting, reuse, composting, circular economy, sustainability, environmental impact, recycling logistics, and documented REKO services. It must refuse medical, legal, financial, political, coding, relationship, and unrelated general questions.

The current gate is intentionally conservative and keyword-based for this prototype. Before production, add automated scope tests, request logging with sensitive data excluded, rate limiting, abuse monitoring, and stronger intent classification.

### Verification completed

- `npm run build` passes for the React client.
- The API health endpoint passes locally.
- Local mock wallet creation and transaction flows pass locally.
- Groq returns a local demo answer until `GROQ_API_KEY` is supplied.

### Next backend milestones

1. Add production authentication and authorization.
2. Add stronger request validation, rate limiting, and audit logging.
3. Connect the chatbot to a secured Groq API key in deployment.
4. Add automated tests for chat scope and API errors.
5. Add deployment configuration and monitoring.
### Hackathon wallet demo scope

For the hackathon, wallet creation is automatic during signup and uses a local mock wallet adapter. The same wallet supports recycling credits and debits. Debit actions are presented as separate user flows such as **Pay Bills**. The current mock API supports:

- `POST /api/wallets` ï¿½ automatically create a wallet after signup.
- `GET /api/wallets/:walletId` ï¿½ retrieve wallet and transaction history.
- `GET /api/wallets/:walletId/balance` ï¿½ retrieve the current balance.
- `POST /api/wallets/:walletId/credit` ï¿½ simulate a recycling payout.
- `POST /api/wallets/:walletId/debit` ï¿½ simulate a withdrawal or debit.
- `POST /api/wallets/:walletId/pay-bills` ï¿½ simulate a bill payment from the wallet.

This is demonstration-only data stored in local SQLite. No real Wema credentials or money movement are used. The wallet service is intentionally self-contained so the hackathon demo does not depend on external banking credentials.

### Testing wallet features from the web app

Run two terminals:

```bash
npm run server
npm run dev
```

Open the Vite URL, choose **Get Started**, and continue through login. Login automatically creates a mock wallet and stores its ID in browser local storage. From the dashboard, **Credit demo payout** credits the estimated pickup payout. The **Wallet** navigation option provides controls to credit a recycling payout, pay a demo bill, or simulate a withdrawal, plus a live balance and transaction list.

The mock service uses SQLite for the hackathon demo. Restarting the API preserves users, wallets, pickups, notifications, and transactions in data/reko.sqlite. No bank credentials, bank calls, or real money movement are involved.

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

This remains demo authentication rather than production identity verification. Production work still requires real user authentication, secure cookies or a proven token service, CSRF protection, rate limiting, audit logging, and provider webhook verification.

### Collector payout demo

The hackathon flow now includes persisted pickup records:

1. Sign in as a user and create a pickup request.
2. Open **For Collectors** and log in with a collector email.
3. Review the customer material, weight, location, and estimated payout.
4. Enter and submit a collector estimate.
5. The customer receives an **Incoming estimate** notification.
6. Click **Approve estimate**, then **Release funds**.
7. Sign back in as the customer and open Wallet to see the credited balance and transaction.

The release operation updates the pickup status and credits the customerâ€™s persisted SQLite wallet in one database transaction. The collector view and Wema-style wallet are simulated locally; no real money is moved.

### Collector accounts

Collectors now use a separate `collectors` SQLite table with unique email addresses and salted `scrypt` password hashes. Collector registration and login are separate from customer login:

- `POST /api/collectors/register`
- `POST /api/collectors/login`

Collector sessions receive a collector role. Collector-only pickup routes require that role, while customer wallet routes require a customer role. Plaintext collector passwords are never stored.

### Demo accounts

When the local API starts, it seeds two reusable hackathon accounts into SQLite:

- Customer: `test.customer@reko.local` â€” no password is required in demo login.
- Collector: `test.collector@reko.local` â€” password `collector123`.

The customer account receives one persistent wallet. The collector can review pickup requests, save estimates, and release demo funds into the customer wallet. These credentials are for local demonstrations only and must be replaced before deployment.

### Fashola sustainability assistant

The dashboard chatbot is named **Fashola**. It calls `POST /api/chat/sustainability` and is restricted to recycling, sustainability, waste sorting, reuse, and REKO service questions. If `GROQ_API_KEY` is not configured, it returns a local demo answer so the UI remains testable without external credentials.

Groq uses the OpenAI-compatible endpoint at https://api.groq.com/openai/v1 with model openai/gpt-oss-120b. Set GROQ_API_KEY in the server .env file; never expose it in Vite client variables.
