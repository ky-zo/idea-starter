import { describe, expect, it } from "bun:test";
import { app } from "./index";

describe("worker", () => {
  it("reports health without configuration", async () => {
    const response = await app.request("/health");
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ ok: true, service: "worker" });
  });

  it("keeps task routes closed without a secret", async () => {
    const response = await app.request("/tasks/demo", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: "demo", durationMs: 100 }),
    });

    expect(response.status).toBe(503);
  });
});
