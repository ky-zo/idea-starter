# Deployment map

The `deploy-product` skill guides these steps and verifies the live result. This document
is the human-readable map.

| Part | Default host | Deploy when |
| --- | --- | --- |
| `apps/web` | Vercel | Every web product |
| Postgres | Supabase | Data must survive |
| `apps/worker` | Fly.io | Long tasks or a continuously running process are required |
| `apps/worker` alternative | Render | A dashboard and Git-connected deploy are preferable |
| Expo app | EAS Build + app stores | Mobile-native behavior is in scope |
| Payments | Stripe | The first version charges money |
| AI Gateway | Vercel AI Gateway | The approved journey requires model generation or judgment |

## Web on Vercel

1. Push the repository to GitHub.
2. Import it into Vercel.
3. Choose `apps/web` as the project root.
4. Add the environment variables for the included batteries this product actually uses.
5. Deploy, then verify the homepage, one product journey, and `/api/health`.

Vercel recognizes Turborepo and configures the monorepo build. Preview deployments should
be tested before promoting production.

## AI on Vercel

Set `AI_MODEL` only when AI is part of the approved first-version contract. Vercel AI
Gateway can authenticate production and preview deployments with OIDC, so a stored API key
is optional there. For local development, use `AI_GATEWAY_API_KEY` or pull the Vercel OIDC
environment and run with `vercel dev`.

The included chat route requires a Better Auth session. Before enabling a different access
policy, add a real rate limiter or quota, set a spend budget, and verify that private user
data is not sent to a model without an explicit product reason.

## Worker on Fly.io

The worker is independently deployable from its own directory:

```bash
cd apps/worker
fly launch --no-deploy
fly secrets set WORKER_SECRET=...
fly deploy
```

The Dockerfile pins Bun. The service must answer `GET /health`. Change the default region
to one close to the product's users and data.

## Worker on Render

`render.yaml` defines the Docker service. Create a Blueprint from the repository and let
Render generate `WORKER_SECRET`. Verify the `/health` endpoint after the first deploy.

## Database changes

`packages/db/src/schema.ts` is the sole schema source and the repository intentionally does
not generate or commit SQL migrations. Apply a reviewed schema change explicitly:

```bash
pnpm db:push
```

Drizzle compares that TypeScript schema with the target database and shows proposed
changes. Never point a local experiment at production data. For a production push, confirm
the target, back up important data, review destructive prompts, write a rollback plan, and
obtain explicit user approval. Do not hide `db:push` inside a web build.

## Release gate

Before every production deploy:

```bash
pnpm check
pnpm security:quick
```

Deepsec is opt-in because an agent-powered scan can consume meaningful model budget. Run it
only with explicit cost approval and follow the generated setup instructions.
