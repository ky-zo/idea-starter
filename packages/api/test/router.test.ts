import { describe, expect, it } from "vitest";
import { appRouter, createTRPCContext } from "../src/index";

const context = createTRPCContext({
  headers: new Headers(),
  session: null,
});

describe("starter router", () => {
  it("reports a healthy API", async () => {
    const result = await appRouter.createCaller(context).health.check();

    expect(result.ok).toBe(true);
    expect(result.service).toBe("web-api");
  });

  it("keeps web as the default surface", async () => {
    const result = await appRouter.createCaller(context).starter.recommendSurface({
      needsCamera: false,
      needsOffline: false,
      needsStoreDistribution: false,
    });

    expect(result.surface).toBe("web");
  });

  it("protects database procedures before opening a connection", async () => {
    await expect(appRouter.createCaller(context).ideas.recent()).rejects.toMatchObject({
      code: "UNAUTHORIZED",
    });
  });
});
