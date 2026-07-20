import { timingSafeEqual } from "node:crypto";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import { logger } from "hono/logger";
import { secureHeaders } from "hono/secure-headers";
import { z } from "zod";

const taskInput = z.object({
  name: z.string().trim().min(1).max(100),
  durationMs: z.number().int().min(100).max(30_000).default(3_000),
});

function secretsMatch(received: string, expected: string) {
  const receivedBytes = Buffer.from(received);
  const expectedBytes = Buffer.from(expected);
  return (
    receivedBytes.length === expectedBytes.length && timingSafeEqual(receivedBytes, expectedBytes)
  );
}

export const app = new Hono();

app.use(logger());
app.use(secureHeaders());
app.use(
  "/tasks/*",
  bodyLimit({
    maxSize: 64 * 1024,
    onError: (context) => context.json({ error: "Request body is too large." }, 413),
  }),
);

app.get("/health", (context) =>
  context.json({
    ok: true,
    service: "worker",
    release: process.env.RELEASE_ID ?? "local",
  }),
);

app.use("/tasks/*", async (context, next) => {
  const secret = process.env.WORKER_SECRET;
  if (!secret) {
    return context.json(
      {
        error: "WORKER_SECRET is not configured.",
        next: "Add it before enabling task endpoints.",
      },
      503,
    );
  }

  const authorization = context.req.header("authorization");
  const received = authorization?.startsWith("Bearer ") ? authorization.slice(7) : "";

  if (!received || !secretsMatch(received, secret)) {
    return context.json({ error: "Invalid worker credentials." }, 401);
  }

  await next();
});

app.post("/tasks/demo", zValidator("json", taskInput), async (context) => {
  const task = context.req.valid("json");
  const taskId = crypto.randomUUID();
  const startedAt = new Date();

  await Bun.sleep(task.durationMs);

  return context.json({
    id: taskId,
    name: task.name,
    status: "completed",
    startedAt,
    completedAt: new Date(),
    note: "Replace this demonstration with a durable, idempotent product task.",
  });
});

app.notFound((context) =>
  context.json(
    {
      error: "Route not found.",
      available: ["GET /health", "POST /tasks/demo"],
    },
    404,
  ),
);

export default {
  port: Number(process.env.PORT ?? 3001),
  fetch: app.fetch,
};
