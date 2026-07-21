# Idea Starter

[![CI](https://github.com/ky-zo/idea-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/ky-zo/idea-starter/actions/workflows/ci.yml)

Turn an idea into a real product with an AI coding agent, without having to choose a
technology stack first.

The starter is batteries included: Next.js, Expo, tRPC, Better Auth, Drizzle/Postgres,
shadcn/ui, and a Hono/Bun worker are already installed and connected. Your agent starts
with product questions, configures what the approved first version needs, and can
deliberately remove what it does not.

## The one-prompt start

Open a new task in your coding agent—even in an empty workspace—and paste this one prompt:

> Set up my new product from https://github.com/ky-zo/idea-starter.
>
> If the repository is not already in this workspace, bring in a fresh copy and treat it as
> my project; never push my product changes back to the upstream starter. Do this yourself
> with the tools available instead of asking me to clone or install it. Then read `AGENTS.md`
> and `.agents/skills/start-product/SKILL.md` and follow the `start-product` workflow.
>
> Important: "set up" means guide me from an idea to a deployed first version, not merely
> clone the repository, install dependencies, run checks, or launch the starter screen.
> Assume I am non-technical. After the repository is available, immediately begin product
> discovery. Ask compact rounds of three independent decision questions, recommend an answer
> for each, and explain tradeoffs in plain language. Ask one at a time when one answer changes
> the next decision. Discover technical facts yourself. Keep `PRODUCT.md`, the domain glossary,
> and only genuinely important ADRs current. Wait for my approval of the first-version contract
> before implementing product features.
> Then build the approved journey, configure only the included batteries it needs,
> deliberately remove what it does not need, run the release checks, and guide me through
> provider setup and deployment. Do not declare setup complete until the approved product
> is live, unless you are waiting for my answer or approval, or blocked by an action only I
> can take. Start now with the first product question round.

The URL makes the same prompt work before or after the repository is in the workspace. It
also defines the stopping condition, so a successful install is not mistaken for a
finished product setup. The agent can depart from this stack when another platform is
genuinely a better fit.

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
  ai/        AI SDK configuration, validated messages, and Gateway streaming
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
- **AI:** Vercel AI SDK with provider-neutral AI Gateway streaming, installed but dormant
  until an approved product sets `AI_MODEL`; the example endpoint requires Better Auth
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
