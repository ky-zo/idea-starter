import { convertToModelMessages, safeValidateUIMessages, streamText, type UIMessage } from "ai";
import { z } from "zod";

const MAX_CHAT_MESSAGES = 50;

const chatRequestSchema = z
  .object({
    messages: z.array(z.unknown()).min(1).max(MAX_CHAT_MESSAGES),
  })
  .strict();

type AIEnvironment = Readonly<Record<string, string | undefined>>;

export type AIAuthentication = "api-key" | "vercel-oidc" | "missing";

export interface AIConfiguration {
  authentication: AIAuthentication;
  configured: boolean;
  missing: Array<"AI_MODEL" | "gateway authentication">;
  model: string | null;
}

export class AIConfigurationError extends Error {
  readonly code = "AI_NOT_CONFIGURED";
  readonly status = 503;

  constructor(readonly configuration: AIConfiguration) {
    super(
      "AI is not configured. Set AI_MODEL and use Vercel OIDC or AI_GATEWAY_API_KEY when the product needs AI.",
    );
    this.name = "AIConfigurationError";
  }
}

export class AIRequestError extends Error {
  readonly code = "INVALID_AI_REQUEST";
  readonly status = 400;

  constructor(message: string) {
    super(message);
    this.name = "AIRequestError";
  }
}

export const DEFAULT_AI_SYSTEM_PROMPT =
  "You are a concise, helpful assistant. Follow the product's approved scope and never invent user data.";

export function getAIConfiguration(environment: AIEnvironment = process.env): AIConfiguration {
  const model = environment.AI_MODEL?.trim() || null;
  const authentication = environment.AI_GATEWAY_API_KEY?.trim()
    ? "api-key"
    : environment.VERCEL_OIDC_TOKEN?.trim()
      ? "vercel-oidc"
      : "missing";
  const missing: AIConfiguration["missing"] = [];

  if (!model) missing.push("AI_MODEL");
  if (authentication === "missing") missing.push("gateway authentication");

  return {
    authentication,
    configured: missing.length === 0,
    missing,
    model,
  };
}

export function isAIConfigured(environment: AIEnvironment = process.env) {
  return getAIConfiguration(environment).configured;
}

export async function validateAIChatRequest(input: unknown): Promise<UIMessage[]> {
  const request = chatRequestSchema.safeParse(input);

  if (!request.success) {
    throw new AIRequestError(
      `Expected 1-${MAX_CHAT_MESSAGES} UI messages and no unknown request fields.`,
    );
  }

  const validation = await safeValidateUIMessages({
    messages: request.data.messages,
  });

  if (!validation.success) {
    throw new AIRequestError("The chat messages are not valid AI SDK UI messages.");
  }

  return validation.data;
}

export interface StreamAIChatOptions {
  abortSignal?: AbortSignal;
  input: unknown;
  system?: string;
}

export async function streamAIChat(options: StreamAIChatOptions) {
  const configuration = getAIConfiguration();

  if (!configuration.configured || !configuration.model) {
    throw new AIConfigurationError(configuration);
  }

  const messages = await validateAIChatRequest(options.input);
  const result = streamText({
    model: configuration.model,
    messages: await convertToModelMessages(messages),
    system: options.system ?? DEFAULT_AI_SYSTEM_PROMPT,
    ...(options.abortSignal ? { abortSignal: options.abortSignal } : {}),
  });

  return result.toUIMessageStreamResponse();
}

export type { UIMessage } from "ai";
