# The stack, without the jargon

This repository separates product decisions from technology decisions. The codebase ships
the full default stack so a non-technical builder does not have to assemble it. The first
version should configure and deploy only the machinery required to test its promise; after
scope approval, the agent may remove batteries that are genuinely unnecessary.

| Choice | What it does | Why it is the default |
| --- | --- | --- |
| pnpm | Installs and shares code dependencies | Fast, strict, and good for monorepos |
| Turborepo | Runs tasks across apps and packages | One command without hiding each app |
| Next.js | Builds the web interface and short backend requests | One deployable unit for most first products |
| tRPC | Connects TypeScript UI code to backend functions | End-to-end types without generated clients |
| Better Auth | Handles sessions and sign-in | Flexible, self-owned auth that works with Drizzle |
| Drizzle | Describes and queries the database | SQL-shaped, typed, and portable |
| Postgres | Stores durable product data | Mature and available from several providers |
| Supabase | Hosts Postgres by default | Friendly dashboard and a direct connection string |
| Vercel AI SDK | Streams model output through AI Gateway | One provider-neutral API with Vercel-native authentication |
| shadcn/ui | Supplies editable UI building blocks | The product owns the component code |
| Tailwind CSS | Styles the interface | Fast iteration with explicit design tokens |
| Biome | Formats and lints code | One fast tool instead of ESLint plus Prettier |
| TypeScript 7 | Checks types with the native Go compiler | Stable successor to the `tsgo` preview |
| Hono + Bun | Runs the included long-lived backend | Small, fast, and easy to containerize |
| Expo | Builds the included iOS/Android app | One React Native project with managed store builds |

## Start with web

A responsive web app is the cheapest way to test most ideas. It opens from a link, updates
instantly, and deploys with one Vercel project. Keep and deploy the included Expo surface
only when it enables a specific user behavior.

Use Expo when the test depends on notifications, camera, location, background activity,
offline behavior, or app-store presence. See [ADDING_MOBILE.md](ADDING_MOBILE.md).

Use SwiftUI for a deeply native Apple-platform product. Use Tauri for a desktop product
whose main experience is still web-shaped. The agent must record why the default changed.

## Configure capabilities at the moment of need

### Stored data

Choose Supabase Postgres first. Set `DATABASE_URL`, then use:

```bash
pnpm db:push
```

PlanetScale Postgres is a valid alternative when its workflow or scaling model is a better
fit. Both work through the same `postgres-js` Drizzle driver.

`packages/db/src/schema.ts` is the only schema definition. This repository intentionally
has no generated SQL migrations: change that file and run `pnpm db:push`. For production,
review the proposed changes, back up important data, and get explicit approval before
accepting anything destructive.

### Accounts

Better Auth is wired for both Next.js and Expo, but it stays inactive until database and
auth environment variables exist. Require accounts only when users need private data,
personal history, teams, or paid access. A public calculator or content tool usually does
not need sign-in in its first version.

### Payments

Prefer Stripe-hosted Checkout for the first paid version. It minimizes sensitive UI and
compliance surface. Define the product and price before creating Stripe products or
webhooks.

### AI

Use AI only when the approved user outcome requires model judgment, generation, extraction,
or tool use. Deterministic rules should remain normal product code.

`packages/ai` wraps AI SDK Core and AI Gateway. `apps/web/src/app/api/ai/chat/route.ts`
provides a validated streaming boundary, while `apps/web/src/ai/client.ts` provides the
React `useAIChat` hook. The route remains inactive until `AI_MODEL` and Gateway
authentication exist, and it requires a Better Auth session by default.

AI Gateway accepts model IDs such as `openai/gpt-5` and can switch providers without code
changes. Vercel deployments can authenticate with OIDC; local development can use
`AI_GATEWAY_API_KEY`. Before production, define authorization, per-user usage limits, a spend
budget, private-data rules, and validation for any model output that reaches storage or a
side effect.

### Long-running work

Keep normal backend calls inside Next.js. Use `apps/worker` when a task can exceed the web
request window, maintains a live connection, consumes a queue, or processes webhooks
continuously. A production job queue must persist state; the included endpoint is a clear
deployment and integration example, not a durable queue.

## Why included does not mean deployed

The code and integration seams are preinstalled; provider accounts are not. Every live
provider adds secrets, dashboards, billing, and failure modes. The product contract decides
which included batteries are configured and deployed. An agent may remove unused packages
after that decision, but should not strip the baseline speculatively.

## TypeScript 7 compatibility

`pnpm typecheck` runs the native TypeScript 7 compiler. Next.js still loads the older
TypeScript programmatic API inside `next build`, so the repository also carries Microsoft's
official TypeScript 6 compatibility package under the `typescript` dependency name.
`typescript-7` owns the `tsc` command; the compatibility package exposes only `tsc6`.
