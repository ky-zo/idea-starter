import { AIConfigurationError, AIRequestError, getAIConfiguration, streamAIChat } from "@idea/ai";
import { isAuthConfigured } from "@idea/auth";
import { getOptionalSession } from "@/auth/server";

export const maxDuration = 30;

export async function POST(request: Request) {
  const configuration = getAIConfiguration();

  if (!configuration.configured) {
    return Response.json(
      {
        error: "AI is not configured yet.",
        missing: configuration.missing,
        next: "Set AI_MODEL and configure Vercel AI Gateway when the approved product needs AI.",
      },
      { status: 503 },
    );
  }

  if (!isAuthConfigured()) {
    return Response.json(
      {
        error: "The starter AI endpoint requires Better Auth for cost control.",
        next: "Configure database and auth, or replace this guard with an approved rate-limit policy before enabling public AI.",
      },
      { status: 503 },
    );
  }

  const session = await getOptionalSession(request.headers);

  if (!session) {
    return Response.json({ error: "Sign in to use AI." }, { status: 401 });
  }

  let input: unknown;

  try {
    input = await request.json();
  } catch {
    return Response.json({ error: "The request body must be valid JSON." }, { status: 400 });
  }

  try {
    return await streamAIChat({
      input,
      abortSignal: request.signal,
      system:
        "You are the product's assistant. Be concise, protect private data, and follow the approved product scope.",
    });
  } catch (error) {
    if (error instanceof AIConfigurationError || error instanceof AIRequestError) {
      return Response.json({ error: error.message, code: error.code }, { status: error.status });
    }

    console.error(
      "AI chat request failed",
      error instanceof Error ? error.message : "Unknown provider error",
    );
    return Response.json(
      { error: "The assistant could not respond. Please try again." },
      { status: 502 },
    );
  }
}
