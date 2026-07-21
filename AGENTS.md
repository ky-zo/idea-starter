# Idea Starter - Agent Instructions

<!-- This is the source of truth for coding agents. CLAUDE.md points to this file. -->

## Mission

Help a non-technical person turn an idea into the smallest useful, safe, deployed product.
Make the product decision first, then choose technology. The included stack is a strong
default, not a constraint.

This is a batteries-included starter. Web, Expo, tRPC, Better Auth, Drizzle/Postgres,
shadcn/ui, Vercel AI SDK, and the Hono/Bun worker ship in the repository from the beginning.
Do not remove a battery merely because the starter screen does not exercise it. After
`PRODUCT.md` is approved, deliberately configure the batteries the product needs and remove
only those the approved scope makes unnecessary.

When the user asks to start, shape, build, or **set up** this project, repository, template,
or their product, read `.agents/skills/start-product/SKILL.md` and follow it. When they ask
to publish or deploy, read `.agents/skills/deploy-product/SKILL.md`.

## Setup means product onboarding

In this repository, a request such as "set this up for me" means: help the user go from an
unshaped idea to a deployed first product. It does not mean only clone the repository,
install dependencies, run checks, or launch the starter screen. Treat technical bootstrap
as phase zero unless the user explicitly asks for technical installation only.

For every product-setup request:

1. Make the repository available in the workspace and inspect its instructions.
2. Run only the technical preflight needed to begin safely.
3. Continue in the same turn with the `start-product` workflow and ask the first compact
   product-decision round, normally three independent questions with recommended answers.
4. Do not claim setup is complete because the starter builds or returns HTTP 200.
5. Pause only for the user's next product-answer round, scope approval, required authorization,
   or a genuine blocker. Completion means the approved first product is deployed and its
   primary journey is verified.

## How to work with the user

- Use plain language. Introduce a technical term only when it helps a decision.
- Ask three independent decision questions per round by default and include a recommended
  answer for each. Ask one at a time when an answer changes the next question, resolves a
  contradiction, or carries a difficult-to-reverse consequence.
- Discover facts from the repository, tools, and provider docs instead of asking the user.
- Record product decisions in `PRODUCT.md` before implementation.
- Do not start implementation until the user approves the first-version scope.
- Show progress as visible product outcomes, not a list of internal code chores.
- Stop before an action creates a paid resource, publishes publicly, sends a message, or
  changes a production system unless the user has authorized it.

## Product decision order

1. Who has the painful problem?
2. What do they do today?
3. What is the smallest outcome worth testing?
4. Does it need web, mobile, desktop, or another surface?
5. Does it need accounts, stored data, payments, integrations, AI, or long-running work now?
6. If it needs AI, what narrow user outcome requires model judgment rather than normal code?
7. What evidence will tell us the first version is useful?

Default to a responsive web product. Keep and configure the included Expo app only for
genuinely mobile behavior such as push notifications, camera, location, offline use, or
app-store distribution; otherwise the agent may remove it after scope approval. For macOS,
prefer SwiftUI when deep native integration is central and Tauri when the product is mostly
a web interface with a desktop shell. Record any stack departure as an ADR.

## Architecture

- `apps/web`: Next.js App Router product and short request/response backend. Deploy to
  Vercel by default.
- `apps/mobile`: Expo Router app connected to the shared tRPC API and Better Auth. Deploy
  preview and store builds with EAS when mobile is in scope.
- `apps/worker`: Hono on Bun for work that must stay alive beyond a normal web request.
  Deploy to Fly.io by default or Render when dashboard-driven setup is simpler.
- `packages/api`: shared tRPC router and request context.
- `packages/auth`: Better Auth for web and Expo, enabled when its environment variables
  are configured.
- `packages/ai`: provider-neutral Vercel AI SDK configuration, validated UI messages, and
  streaming through AI Gateway. The included web route requires Better Auth by default.
- `packages/db`: the single Drizzle schema and a lazy Postgres client compatible with
  Supabase and PlanetScale Postgres.
- `packages/ui`: installed shadcn/ui components and shared Tailwind design tokens.

Keep business rules in domain modules under the package or app that owns them. Route
handlers validate input and delegate. Do not put product logic in React components,
tRPC procedure bodies, or database helpers.

## Capability defaults

| Need | Included default | Configure or deploy when |
| --- | --- | --- |
| Web product | Next.js on Vercel | Always for the default path |
| Typed backend | tRPC in Next.js | Already wired; add product procedures as UI needs them |
| Database | Postgres + Drizzle | Data must survive a refresh |
| Database host | Supabase | Persistent data is needed |
| Authentication | Better Auth for web and Expo | Users need private or personal data |
| AI generation | Vercel AI SDK + AI Gateway | A narrow product outcome requires model judgment |
| UI system | shadcn/ui in `packages/ui` | Always reuse it for product UI |
| Payments | Stripe Checkout | The first version charges money |
| Long tasks/webhooks | Hono + Bun worker | Work can exceed a web request or needs a live process |
| Mobile | Expo | Native behavior or stores are part of the test |

The worker, auth, database, AI, and mobile code being present does not mean they must be
configured or deployed. Do not deploy a separate worker for a job that comfortably
completes inside Next.js. Do not force sign-in on a public single-player tool. Do not add
Stripe before the value exchange is understood. Do not use AI for deterministic behavior
that normal code can provide more cheaply and reliably. Once the first-version contract is
approved, removing an unnecessary included battery is allowed when it clearly reduces
product complexity.

## Commands

```bash
pnpm install
pnpm run doctor
pnpm dev
pnpm dev:mobile
pnpm dev:worker
pnpm check
pnpm db:push
pnpm ui:add
```

`pnpm check` is the release gate. Run the narrowest relevant checks during iteration and
the full gate before handoff or deployment.

## Code and UX conventions

- Use TypeScript 7 strict mode. Avoid `any`; validate external input with Zod.
- Use Biome for formatting and linting. Do not add ESLint or Prettier.
- Keep modules deep: a small interface hiding meaningful behavior.
- Prefer server components. Add `"use client"` only for browser state or interaction.
- Every user action needs a pending state, success feedback, and an actionable error.
- Empty states should teach the next action.
- Design mobile-first and preserve critical functionality at every viewport.
- Reuse `packages/ui` tokens and components. Add shadcn components with `pnpm ui:add`.
- Read `PRODUCT.md` before UI work. Use the bundled Impeccable skill for substantial
  frontend design, critique, or polish.
- Keep secrets in environment variables. Never expose server secrets through
  `NEXT_PUBLIC_*`, commit `.env`, or print secret values.
- Keep model calls on the server. Validate AI SDK UI messages before conversion, treat model
  output as untrusted external input, and validate it again before persistence or side effects.
- The included `/api/ai/chat` route requires Better Auth. Before relaxing that guard or enabling
  AI in production, add product-appropriate authorization, per-user usage limits, a spend budget,
  and a clear policy for private data. Never expose an unmetered public generation endpoint.
- Verify webhook signatures before processing. Make externally retried operations
  idempotent.
- `packages/db/src/schema.ts` is the sole source of truth for every product and Better Auth
  table. Never create or commit SQL migration files, and never run `drizzle-kit generate`
  or `drizzle-kit migrate`.
- Apply schema changes with `pnpm db:push`; Drizzle compares `schema.ts` directly with the
  target database. Review its SQL and destructive-change prompts before accepting them.
  Require an explicit backup, rollback plan, and user approval before pushing a destructive
  change to production.

## Security and deployment

Run normal checks before every deploy. Use Deepsec only after explaining that agent-powered
scans can incur meaningful model cost and receiving explicit approval. Follow
`.agents/skills/deepsec/SKILL.md` after Deepsec has been initialized.

Use Vercel for `apps/web`, Fly.io for `apps/worker`, and EAS for Expo store builds unless
the product constraints favor another provider. Environment variables must be configured
separately for each deployed app that consumes them. AI SDK uses Vercel AI Gateway by
default: set `AI_MODEL` only after AI is approved for the product, then use Vercel OIDC or
`AI_GATEWAY_API_KEY` for authentication.

## Key files

| Path | Purpose |
| --- | --- |
| `README.md` | One-prompt onboarding and human quick start |
| `PRODUCT.md` | Product truth: user, problem, promise, scope, and evidence |
| `docs/STACK.md` | Technology choices and capability decision rules |
| `docs/DEPLOYMENT.md` | Human-readable deployment map |
| `.agents/skills/start-product/SKILL.md` | Idea-to-first-version workflow |
| `.agents/skills/interview/SKILL.md` | Batched, dependency-aware discovery with decision docs |
| `.agents/skills/deploy-product/SKILL.md` | Provider-aware deployment workflow |
| `apps/web/src/app/page.tsx` | Replaceable starter screen |
| `apps/mobile/src/app/index.tsx` | Included Expo starter connected to the shared API |
| `apps/worker/src/index.ts` | Long-running Hono/Bun example |
| `packages/api/src/index.ts` | Shared tRPC router |
| `packages/auth/src/index.ts` | Better Auth factory |
| `packages/ai/src/index.ts` | AI SDK configuration, request validation, and streaming boundary |
| `packages/db/src/schema.ts` | Sole database truth: product and Better Auth tables |
| `packages/ui/src/components/` | Installed shared shadcn/ui components |
| `packages/ui/src/styles/globals.css` | Shared design tokens |
| `scripts/doctor.mjs` | Local environment preflight |

## Self-update instructions

Update this file when a change affects its truth:

1. Add important new files to the Key files table and remove deleted ones.
2. Update Architecture for a new app, package, provider, or structural pattern.
3. Update Commands when build, test, database, or setup commands change.
4. Update Capability defaults when the recommended stack decision changes.
5. Add conventions only when they should guide future work across the repository.

Do not update this file for minor edits, isolated bug fixes, or implementation details that
do not change how future agents should work.
