# Product capability decision matrix

Use the first-version user journey, not imagined scale, to make each choice.

## Surface

| Evidence in the journey | Recommend |
| --- | --- |
| Opens from a link; forms, content, dashboard, marketplace, or SaaS | Responsive Next.js web |
| Camera, location, push, offline, sensors, or store distribution is essential | Expo |
| Deep macOS menus, windows, files, system services, or Apple frameworks | SwiftUI |
| Mostly web UI plus light desktop filesystem or tray integration | Tauri |
| Content-first site with almost no application behavior | Consider Astro |

Start with web when evidence is mixed. A later mobile client can use the same tRPC types.

## Capabilities

| Question | Add when yes | Default when no |
| --- | --- | --- |
| Must information survive refresh or be shared? | Postgres + Drizzle | Local or static state |
| Must users have private history, roles, or paid access? | Better Auth | No sign-in |
| Does money change hands in this journey? | Stripe Checkout | No payment integration |
| Does the outcome require model judgment, generation, extraction, or tool use? | AI SDK + AI Gateway | Deterministic product code |
| Can work exceed a normal request, consume a queue, or stay connected? | Hono/Bun worker | Next.js backend |
| Does a third party need to call us later or retry? | Signed, idempotent webhook | No webhook |

## Provider defaults

- Web: Vercel
- Postgres: Supabase; PlanetScale Postgres when its workflow is specifically valuable
- Worker: Fly.io; Render when dashboard-driven Git deploys reduce setup friction
- Mobile builds and stores: EAS
- Payments: Stripe-hosted Checkout
- AI models: Vercel AI Gateway; choose the model only after the required capability is known

## Signals to change the whole stack

Depart from the default when the core experience depends on a platform the stack merely
imitates: deep native desktop behavior, a game engine, on-device ML, strict offline-first
sync, specialized media pipelines, or a content-only site. Record the reason and rejected
default in an ADR.
