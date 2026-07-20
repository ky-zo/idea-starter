# Idea Starter mobile

This included Expo app shares the Next.js tRPC API and Better Auth sessions with the web
app.

From the repository root:

```bash
pnpm dev
pnpm dev:mobile
```

The app discovers the local Next.js host during Expo development. Set
`EXPO_PUBLIC_API_URL` to the deployed web origin for EAS preview and production builds.
Before publishing, replace the placeholder iOS and Android identifiers in `app.json`.

See [`docs/ADDING_MOBILE.md`](../../docs/ADDING_MOBILE.md) for the product decision and
release checklist.
