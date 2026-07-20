# Worker deployment

`apps/worker` is a standalone Hono app on Bun. It exposes `GET /health` and protects task
routes with `WORKER_SECRET`.

## Fly.io default

Run from the worker directory so the Docker build context contains the standalone package:

```bash
cd apps/worker
fly launch --no-deploy
fly secrets set WORKER_SECRET=...
fly deploy
fly status
fly logs
```

Review `fly.toml` before launch:

- choose a region near users and the database
- confirm port `3001`
- decide whether scale-to-zero fits the task model

The included HTTP task can scale to zero. A polling queue consumer cannot wake itself from
zero, so keep a machine running or use an external wake/event mechanism.

Verify:

```bash
curl https://<app>.fly.dev/health
```

## Render alternative

The root `render.yaml` defines a Docker web service with `apps/worker` as its root. Create a
Blueprint from the repository, review the generated plan before confirming, and let Render
generate `WORKER_SECRET`.

Use Render when a Git-connected dashboard flow is more useful than Fly's machine controls.

Official references:

- https://fly.io/docs/launch/deploy/
- https://fly.io/docs/blueprints/working-with-docker/
- https://render.com/docs/monorepo-support
- https://render.com/docs/deploy-bun-docker

