# NOISM Academy — Portfolio Case Study

A full-stack e-learning platform for professional hair artists. Built as a production SaaS product — students browse courses, purchase them via Stripe, and access video content through a protected member dashboard.

> **Note:** This is a public case study repository. All API keys, secrets, and personal contact information have been removed. Use `.env.example` as a reference for required environment variables.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (Pages Router), TypeScript |
| Styling | Tailwind CSS, Framer Motion |
| Auth | Clerk (authentication + user webhooks) |
| CMS | Hygraph / GraphCMS (GraphQL) |
| Payments | Stripe (checkout sessions + webhooks) |
| Email | Resend + Nodemailer |
| State | Zustand |
| Deployment | Vercel |

---

## Architecture Highlights

### Cross-service Webhook Sync

Two webhook handlers coordinate data consistency across three separate systems:

- **`pages/api/webhooks/clerk.ts`** — On `user.created`, creates a `Member` record in Hygraph CMS and fires a welcome email via Resend.
- **`pages/api/webhooks/stripe.ts`** — On `checkout.session.completed`, creates a `Purchase` record in Hygraph, publishes it, links it to the member, and sends a purchase confirmation email.

This keeps Clerk (identity), Hygraph (content + ownership), and Stripe (billing) in sync without a dedicated database.

### Protected Routes with Clerk Middleware

`middleware.ts` uses Clerk's `createRouteMatcher` to declaratively protect the dashboard, checkout, and support routes. Unauthenticated requests are redirected to sign-in with the return URL preserved.

### GraphQL Client with Rate-Limit Retry

`lib/apollo-client.ts` wraps Apollo's `HttpLink` with a `RetryLink` configured to retry specifically on HTTP 429 responses from Hygraph — preventing build failures on ISR pages under heavy CMS load.

### Multi-step Checkout State

`store/checkoutStore.ts` uses Zustand to manage checkout state (selected course, price tier, session ID) across page navigations without prop drilling or URL state.

### Static Site Generation + ISR

The homepage and course listing pages use `getStaticProps` with ISR (`revalidate: 86400`) — served as static HTML, updated in the background every 24 hours without a full redeploy.

---

## Project Structure

```
├── pages/
│   ├── api/
│   │   ├── webhooks/          # Stripe & Clerk webhook handlers
│   │   ├── create-checkout-session.ts
│   │   ├── get-*.ts           # Data fetching endpoints
│   │   └── send-*.ts          # Email dispatch endpoints
│   ├── checkout/              # Purchase flow
│   ├── courses/               # Course listing & detail (SSG)
│   ├── dashboard/             # Member learning area (protected)
│   └── index.tsx              # Homepage (SSG + ISR)
├── components/
│   ├── Blocks/                # Page section components
│   ├── Checkout/              # Payment UI
│   ├── CoursePlay/            # Video player & lesson navigation
│   └── layout/                # Header, Footer
├── lib/
│   ├── apollo-client.ts       # GraphQL client with retry logic
│   ├── queries.ts             # All Hygraph GraphQL queries
│   └── email/                 # Email template functions
├── store/                     # Zustand stores
├── hooks/                     # Custom React hooks
├── types/                     # TypeScript type definitions
└── middleware.ts              # Clerk auth middleware
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables and fill in your own values
cp .env.example .env.local

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

See `.env.example` for all required environment variables (Clerk, Hygraph, Stripe, Resend).
