import { getAuth, isAuthConfigured } from "@idea/auth";

async function handler(request: Request) {
  if (!isAuthConfigured()) {
    return Response.json(
      {
        error: "Auth is not configured yet.",
        next: "Set DATABASE_URL, BETTER_AUTH_SECRET, and BETTER_AUTH_URL when accounts are needed.",
      },
      { status: 503 },
    );
  }

  return getAuth().handler(request);
}

export { handler as GET, handler as POST };
