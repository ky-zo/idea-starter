# Data and payments

## Postgres

Supabase is the default host. PlanetScale Postgres is compatible when its workflow better
fits the product. Use a pooled runtime URL when recommended by the provider and a direct URL
for schema administration when the provider supplies both.

The starter uses `postgres-js` with prepared statements disabled, which is compatible with
Supabase transaction pooling.

`packages/db/src/schema.ts` is the only schema source. This starter intentionally does not
generate SQL migration files. Before changing production, inspect the schema diff, back up
important data, confirm the connection target, and prepare a rollback plan. Then run:

```bash
pnpm db:push
```

Drizzle will compare the TypeScript schema to the target database and request confirmation.
Do not approve destructive production changes without explicit user authorization. Never
run `drizzle-kit generate` or `drizzle-kit migrate` in this repository.

Set `DATABASE_URL` separately in every deployed app that queries Postgres. Prefer the same
region for data and compute.

## Stripe

Use hosted Checkout for the first paid version. Before creating resources, confirm:

- what is sold
- one-time or recurring price
- amount and currency
- trial/refund behavior
- who may access the purchase
- test mode versus live mode

Keep secret keys server-side. Verify webhook signatures from the raw body. Store Stripe
event IDs and make handlers idempotent before enabling live mode.

Deploy the web endpoint first, then register its public webhook URL. Exercise a complete
test-mode purchase and access change. Switching to live mode and creating live prices are
explicit production actions.

Official references:

- https://orm.drizzle.team/docs/get-started/supabase-existing
- https://better-auth.com/docs/adapters/drizzle
- https://docs.stripe.com/checkout
- https://docs.stripe.com/webhooks/signature
