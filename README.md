# Buzora

Buzora is a full-stack startup ecosystem platform by Fallix. It combines founder networking, startup idea validation, mentor and investor workflows, community collaboration, AI tooling, jobs, events, and subscription billing in one Next.js application.

## Stack

- **Next.js 14** App Router with React Server Components
- **TypeScript** (strict mode, ES2022)
- **Tailwind CSS** + Radix UI primitives
- **Prisma ORM** + PostgreSQL
- **NextAuth.js v5** (JWT + OAuth)
- **OpenAI**, **Stripe**, **Cloudinary**
- **Socket.io** real-time messaging
- **Zustand** client state
- **Zod** validation across forms and API routes

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy environment variables:

   ```bash
   cp .env.example .env.local
   ```

3. Configure PostgreSQL and third-party credentials in `.env.local`.
4. Generate Prisma client and run migrations:

   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```

5. Seed development data:

   ```bash
   npm run prisma:seed
   ```

6. Start development server:

   ```bash
   npm run dev
   ```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint check |
| `npm run typecheck` | TypeScript validation |
| `npm run format` | Prettier format |
| `npm run prisma:generate` | Generate Prisma client |
| `npm run prisma:migrate` | Run database migrations |
| `npm run prisma:seed` | Seed development data |

## Core Modules

- Authentication and onboarding
- Role-based dashboard
- Startup ideas hub with AI validation
- Founder network and co-founder matching
- Communities and messaging
- Investor and mentor portals
- Jobs, showcase, events, academy, services
- Startup OS, notifications, admin, billing

## Public Tools (migrated from legacy HTML)

All original content preserved, rebuilt in TypeScript + React:

- `/business-plan` — Interactive business plan builder
- `/mentor-match` — AI-powered mentor matching
- `/pitch-practice` — Pitch recording with AI feedback
- `/certificates` — Business & personal document guides
- `/resources` — Resource hub (links to detailed guides)
- `/feedback` — User feedback form
- `/testimonials` — Customer testimonials

Legacy HTML paths automatically redirect to the new routes.

## Project Structure

```
app/
  (auth)/          — Login, register, password reset
  (dashboard)/     — Authenticated platform modules
  (marketing)/     — Public tools and legacy content
  api/             — REST API routes (AI, Stripe, upload, etc.)
components/
  marketing/       — Public tool UI (React + TypeScript)
  dashboard/       — Dashboard module components
  layout/          — Navbar, footer, sidebar
  ui/              — Shared design system primitives
lib/
  content/         — Static content data (preserved from legacy)
  api/             — API response helpers
  auth.ts          — NextAuth configuration
hooks/             — Reusable React hooks
prisma/            — Schema and seed script
store/             — Zustand client state
types/             — Shared TypeScript contracts
public/
  images/          — Brand and team assets
  legacy/          — Legacy resource sub-pages
```

## Notes

- Branding credits Fallix throughout the product.
- AI endpoints include request validation and rate limiting hooks.
- Some third-party flows require valid credentials before they can be exercised end-to-end.
- CI runs lint, typecheck, and build on push via GitHub Actions.
