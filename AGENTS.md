# [App Name]

## Overview
Client-side SaaS app built from `orb-vite-boilerplate`.

## Tech Stack
- Vite 6, React 19, TypeScript 5 (strict)
- Tailwind CSS 4, shadcn/ui, @tabler/icons-react
- Convex (real-time database + serverless backend)
- Clerk authentication (@clerk/clerk-react)
- Stripe payments (client-side redirect to Checkout)
- react-router-dom v7 for routing
- TanStack Query + Table, Sonner

## Important: No SSR
This is a fully client-side app. There is no server-side rendering, no API routes in the traditional sense. Convex replaces both the database and the backend.

## Project Structure
- `src/routes/` — Page components mapped to react-router-dom routes
- `src/components/` — UI components (shadcn in ui/, layout/, shared/, data/, marketing/)
- `src/lib/` — Utilities, Stripe client, email helpers, Sentry, audit
- `src/hooks/` — Custom React hooks
- `src/providers/` — React context providers (theme, Convex, toast)
- `src/types/` — TypeScript type definitions
- `src/__tests__/` — Vitest + Testing Library tests
- `convex/` — Convex functions (at project root, NOT in src/)

## Convex is the Backend
- Convex replaces both Supabase AND API routes
- Convex has built-in cron jobs (no Vercel Cron needed)
- Convex functions (queries, mutations, actions) run on Convex's servers
- `convex/_generated/` is auto-generated and gitignored
- Add new tables in `convex/schema.ts`
- Add new functions in `convex/*.ts` files

## Auth Flow (Clerk + Convex)
- Clerk handles authentication UI (SignIn, SignUp, UserButton components)
- `ConvexProviderWithClerk` bridges Clerk auth into Convex
- Convex functions can access the authenticated user via `ctx.auth.getUserIdentity()`
- Clerk webhooks sync user data to the Convex `users` table
- `<ProtectedRoute>` component guards authenticated pages

## Environment Variables
- Client-side vars use `VITE_` prefix (not `NEXT_PUBLIC_`)
- Access via `import.meta.env.VITE_*` (not `process.env`)
- Server-side vars (Stripe secret, Clerk secret) are used in Convex env config

## Conventions
- Use `@/*` path aliases (maps to `./src/*`)
- Use `cn()` from `@/lib/utils` for conditional classes
- Icons from `@tabler/icons-react`
- Toasts via `sonner` (toast function)
- Dark mode via custom ThemeProvider (localStorage, no next-themes)
- No `"use client"` directives needed (everything is client-side)

## Adding Convex Functions
```typescript
// convex/myFeature.ts
import { query, mutation, action } from "./_generated/server";
import { v } from "convex/values";

// Query — reactive, re-runs when data changes
export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("myTable").collect();
  },
});

// Mutation — writes to the database
export const create = mutation({
  args: { name: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db.insert("myTable", { name: args.name });
  },
});

// Action — for side effects (HTTP calls, etc.)
export const doSomething = action({
  args: {},
  handler: async (ctx) => {
    // Can call external APIs, use mutations/queries via ctx.runMutation/ctx.runQuery
  },
});
```

## Do Not
- Install `next` or `next-themes` — this is Vite, not Next.js
- Install `framer-motion` — use `motion` package instead
- Put Convex files in `src/` — the `convex/` directory must be at project root
- Use `process.env` — use `import.meta.env` for client-side env vars
- Install competing UI libraries
- Put secrets in code
