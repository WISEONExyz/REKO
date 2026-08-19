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