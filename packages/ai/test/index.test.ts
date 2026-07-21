import { describe, expect, it } from "vitest";
import {
  AIRequestError,
  getAIConfiguration,
  isAIConfigured,
  validateAIChatRequest,
} from "../src/index";

describe("AI configuration", () => {
  it("stays dormant without a model or Gateway authentication", () => {
    expect(getAIConfiguration({})).toEqual({
      authentication: "missing",
      configured: false,
      missing: ["AI_MODEL", "gateway authentication"],
      model: null,
    });
  });

  it("supports an AI Gateway API key", () => {
    expect(
      getAIConfiguration({
        AI_GATEWAY_API_KEY: "gateway-key",
        AI_MODEL: "openai/gpt-5",
      }),
    ).toMatchObject({
      authentication: "api-key",
      configured: true,
      model: "openai/gpt-5",
    });
  });

  it("supports Vercel OIDC without a stored API key", () => {
    expect(
      isAIConfigured({
        AI_MODEL: "anthropic/claude-sonnet-4.5",
        VERCEL_OIDC_TOKEN: "oidc-token",
      }),
    ).toBe(true);
  });
});

describe("AI chat request validation", () => {
  it("accepts AI SDK UI messages", async () => {
    await expect(
      validateAIChatRequest({
        messages: [
          {
            id: "message-1",
            role: "user",
            parts: [{ type: "text", text: "Hello" }],
          },
        ],
      }),
    ).resolves.toHaveLength(1);
  });

  it("rejects malformed messages before calling a model", async () => {
    await expect(
      validateAIChatRequest({ messages: [{ role: "user", parts: "Hello" }] }),
    ).rejects.toBeInstanceOf(AIRequestError);
  });

  it("rejects unknown request fields", async () => {
    await expect(
      validateAIChatRequest({
        messages: [
          {
            id: "message-1",
            role: "user",
            parts: [{ type: "text", text: "Hello" }],
          },
        ],
        model: "attacker-controlled/model",
      }),
    ).rejects.toBeInstanceOf(AIRequestError);
  });
});
