# Idea Starter

[![CI](https://github.com/ky-zo/idea-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/ky-zo/idea-starter/actions/workflows/ci.yml)

Turn an idea into a real product with an AI coding agent, without having to choose a
technology stack first.

The starter is batteries included: Next.js, Expo, tRPC, Better Auth, Drizzle/Postgres,
shadcn/ui, and a Hono/Bun worker are already installed and connected. Your agent starts
with product questions, configures what the approved first version needs, and can
deliberately remove what it does not.

## The one-prompt start

1. Click **Use this template** on GitHub, then open the new repository in your coding agent.
2. Paste this:

> Read `AGENTS.md` and `.agents/skills/start-product/SKILL.md`, then use the
> `start-product` workflow to help me turn my idea into a deployed first version.
> Assume I am not technical. Ask one decision question at a time, recommend an answer,
> and explain tradeoffs in plain language. Discover facts yourself. Do not start building
> until you have written `PRODUCT.md` and I approve the first-version scope. Start from the
> batteries-included stack, configure what the product needs, deliberately remove what it
> does not need, run the checks, and guide me through deployment.

That prompt takes the agent through idea discovery, scope, setup, implementation, and
deployment. It can depart from this stack when another platform is genuinely a better fit.

## Run it yourself

You need [Node.js 22+](https://nodejs.org/) and [pnpm](https://pnpm.io/).

```bash
corepack enable
pnpm install
pnpm run doctor
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

No `.env` file is needed for the starter screens. When you configure database and auth:

```bash
cp .env.example .env
pnpm db:push
```

## What is already here

```text
apps/
  web/       Next.js app and short request/response backend
  mobile/    Expo app sharing tRPC and Better Auth with the web app
  worker/    Hono + Bun service for long-running work
packages/
  api/       shared tRPC router
  auth/      Better Auth setup
  db/        Drizzle schema and Postgres client
  ui/        shared shadcn-compatible components and design tokens
.agents/
  skills/    product, deployment, design, security, and architecture workflows
```

- **Web:** Next.js 16, React 19, tRPC, TanStack Query, Tailwind CSS, and shadcn/ui
- **Data:** Drizzle with Postgres. Supabase is the default recommendation; PlanetScale
  Postgres also works with the same driver.
- **Auth:** Better Auth for web and Expo, ready for email/password and social sign-in
- **Mobile:** Expo Router with shared typed API calls, auth cookie storage, and EAS config
- **Worker:** Hono on Bun, with Docker, Fly.io, and Render configuration
- **Tooling:** pnpm, Turborepo, Biome, and native TypeScript 7 (the stable successor to
  the `tsgo` preview)
- **UI:** shadcn/ui primitives are installed in the shared UI package and its CLI is
  monorepo-aware

## Useful commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the web app |
| `pnpm dev:mobile` | Start the included Expo app |
| `pnpm dev:worker` | Start the long-running worker |
| `pnpm run doctor` | Check the local setup |
| `pnpm check` | Format, lint, type-check, test, and build |
| `pnpm db:push` | Make Postgres match the sole schema in `packages/db/src/schema.ts` |
| `pnpm ui:add` | Add a shadcn component to the shared UI package |
| `pnpm security:quick` | Dependency and deterministic UI checks |
| `pnpm security:deep:setup` | Initialize optional Deepsec scanning |

Read [the stack guide](docs/STACK.md), [deployment guide](docs/DEPLOYMENT.md), and
[skills guide](docs/SKILLS.md) when you want the reasoning behind the defaults.

## Batteries included, activation deliberate

The code is included; paid resources and provider configuration are not. The landing page
runs without secrets, and lazy database/auth setup means unused services do not block local
work. Start with one valuable user journey, configure only what it uses, then let your
agent remove unnecessary batteries after the scope is explicit.
