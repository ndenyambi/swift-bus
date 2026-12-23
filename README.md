# SwiftBus

A multi-step online bus ticket booking flow built with Next.js — pick a route, choose your seat, enter passenger details, pay, and get your ticket summary, all in a clean guided wizard.

## What it does

SwiftBus walks a passenger through the full booking journey as a sequence of pages, carrying the booking state along the way with Redux:

1. **Home** (`/`) — landing page with a carousel and testimonials
2. **Travel route** (`/travel-route`) — pick origin, destination and travel date
3. **Travel details** (`/travel-details`) — review available trips/times
4. **Seats** (`/seats`) — pick a seat on the bus
5. **Personal details** (`/personal-details`) — passenger information
6. **Payments** (`/payments`) — payment step
7. **Ticket summary** (`/ticket-summary`) — final confirmation/ticket

Each step is its own page under `src/pages`, with booking state (route, seat, passenger info) held in a Redux slice (`src/store/ticketSlice.ts`) so it survives navigation between steps, and persisted via `redux-persist` so a refresh doesn't lose progress.

## Tech stack

- **Next.js 15** (Pages Router) + React 19, TypeScript
- **Redux Toolkit** + **react-redux** + **redux-persist** for booking-flow state
- **Tailwind CSS** for styling
- **Swiper** for the homepage carousel, **react-datepicker** for date selection
- **SweetAlert2** for user-facing alerts/confirmations
- **Axios** included for API calls (the flow currently runs on local/mock data in `src/utils/data`, ready to swap in a real backend)

This is a frontend-only project — there is no server or database in this repo. All booking data currently comes from local mock data and Redux state.

## Architecture

```mermaid
flowchart LR
    subgraph Client["Next.js App (Pages Router)"]
        Home["/ (Home)"] --> Route["/travel-route"]
        Route --> Details["/travel-details"]
        Details --> Seats["/seats"]
        Seats --> Personal["/personal-details"]
        Personal --> Payments["/payments"]
        Payments --> Summary["/ticket-summary"]
    end

    subgraph State["Redux Store"]
        Slice["ticketSlice (booking state)"]
        Persist["redux-persist (localStorage)"]
    end

    Client <--> State
    Client -.->|axios, not yet wired to a real API| API[("Future backend / payment API")]
```

## Running it locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables or external services are required to run the booking flow as-is, since it works against local mock data.

If you wire it up to a real backend/payment provider, you'd typically add something like:

```bash
# .env.local
NEXT_PUBLIC_API_BASE_URL=your-backend-url-here
PAYMENT_PROVIDER_KEY=your-payment-key-here
```

(These aren't currently read by the code — they're a starting point if you extend it.)

## Deployment

SwiftBus is static/frontend-only and deploys cleanly to **Vercel** (built by the same team as Next.js, so zero config needed) for free:

1. Push the repo to GitHub (already done).
2. Go to [vercel.com/new](https://vercel.com/new) and import `ndenyambi/swift-bus`.
3. Framework preset: Vercel auto-detects Next.js — leave defaults (`next build`, output `.next`).
4. No environment variables needed for the current mock-data version.
5. Deploy — you'll get a live `*.vercel.app` URL in about a minute.

Netlify works too, via its Next.js runtime plugin, if you'd rather host there.

## Credit

Developed by [Nfor Nde Nyambi](https://nde.ndetek.com)
