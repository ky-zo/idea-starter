---
name: deploy-product
description: Prepare, deploy, and verify an Idea Starter product across Vercel, Fly.io or Render, Supabase or PlanetScale, Stripe, and Expo/EAS. Use when the user asks to set up hosting, publish, ship, configure production, add a domain, or prepare an app-store release.
---

# Deploy a Product

Deploy only the product parts that exist. A green provider dashboard is not completion; the
primary user journey must work at the public URL.

## 1. Establish scope and authority

Read `PRODUCT.md`, `AGENTS.md`, the git diff, app/package manifests, `.env.example`, and
existing provider configuration.

Identify:

- deployable apps in scope
- database and pending schema changes
- AI model, access policy, usage limits, and Gateway authentication when AI is enabled
- external integrations and webhooks
- required environment variables by app
- whether this is preview, staging, or production
- actions that create cost, public visibility, or irreversible state

If the user asked to deploy, normal provider project creation and configuration are in
scope. Still pause before selecting a paid plan, purchasing a domain, applying a destructive
schema change, or submitting to an app store.

## 2. Select the path

- Read [references/vercel.md](references/vercel.md) for `apps/web`.
- Read [references/worker.md](references/worker.md) only when `apps/worker` is required.
- Read [references/mobile.md](references/mobile.md) only when an Expo app exists.
- Read [references/data-and-payments.md](references/data-and-payments.md) only for selected
  database or payment capabilities.

Use another provider when the documented product constraint justifies it. Record a durable
departure as an ADR.

## 3. Preflight

Require a clean result:

```bash
pnpm run doctor
pnpm check
pnpm security:quick
```

Also verify:

- no secrets or `.env` files are tracked
- production environment-variable names are complete
- AI endpoints require authorization and usage limits; model output is validated before storage
- `packages/db/src/schema.ts` is reviewed as the sole database source
- webhook handlers verify signatures and are idempotent
- health endpoints do not depend on optional providers
- the git commit being deployed is known

Deepsec is not a default preflight. Explain expected model usage and obtain explicit
approval before `pnpm security:deep:setup` or any scan.

## 4. Provision in dependency order

Use this order so each downstream app receives real upstream URLs:

1. Database and storage
2. Worker or other backend service
3. Web app
4. Auth redirect URLs and webhook endpoints
5. AI Gateway model access and spend controls
6. Payments
7. Mobile builds
8. Custom domain

Generate secrets with a cryptographically secure tool. Store them directly in provider
secret stores. Do not paste secret values into chat, logs, source, or documentation.

## 5. Deploy

Prefer provider CLIs or connected tools when authenticated. Report the exact project/app
name and environment being changed before production actions.

Apply `pnpm db:push` as a separate explicit step when the target database must change.
Confirm the target, inspect destructive prompts, and do not hide schema mutation inside a
web build. Never generate or apply SQL migration files in this repository.

## 6. Verify and hand off

Check:

1. health endpoint
2. homepage and static assets
3. primary user journey
4. auth sign-in/out when enabled
5. one safe database write/read when enabled
6. worker call or webhook when enabled
7. payment test mode when enabled
8. one authorized AI request, streaming behavior, and usage attribution when enabled
9. mobile install/build when enabled
10. provider logs for unexpected errors

Record:

- live URLs
- provider project names
- environment (preview/staging/production)
- deployed commit
- schema push target and result
- smoke-test evidence
- known warnings
- rollback action

Never claim success from build logs alone.
