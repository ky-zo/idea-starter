# Vercel web deployment

Deploy `apps/web` as one Vercel project.

## Configuration

- Root Directory: `apps/web`
- Framework: Next.js
- Install command: automatic pnpm detection
- Build command: automatic, or `cd ../.. && pnpm turbo run build --filter=@idea/web`
- Output directory: Next.js default
- Health URL: `/api/health`

Vercel recognizes Turborepo and can configure filtered builds. Keep build-affecting
environment variables declared in `turbo.json`.

## Sequence

1. Confirm the GitHub repository and branch.
2. Create or link the Vercel project.
3. Set environment variables separately for Preview and Production.
4. Deploy a preview first.
5. Smoke-test the primary journey.
6. Promote or deploy production.
7. Add the production URL to `BETTER_AUTH_URL` and provider redirect URLs when auth exists.

From a configured CLI:

```bash
vercel link --cwd apps/web
vercel deploy --cwd apps/web
vercel deploy --prod --cwd apps/web
```

Use the dashboard import flow when it is easier for a first-time user. Do not purchase a
domain without approval.

Official references:

- https://vercel.com/docs/monorepos/turborepo
- https://vercel.com/docs/frameworks/full-stack/nextjs

