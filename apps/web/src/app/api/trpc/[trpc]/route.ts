import type { NextRequest } from "next/server";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter, createTRPCContext } from "@idea/api";
import { getOptionalSession } from "@/auth/server";

async function handler(request: NextRequest) {
  return fetchRequestHandler({
    endpoint: "/api/trpc",
    router: appRouter,
    req: request,
    createContext: async () => {
      const session = await getOptionalSession(request.headers);

      return createTRPCContext({
        headers: request.headers,
        session: session
          ? {
              user: {
                id: session.user.id,
                email: session.user.email,
                name: session.user.name,
              },
            }
          : null,
      });
    },
    onError({ error, path }) {
      console.error(`tRPC request failed at ${path ?? "unknown path"}: ${error.message}`);
    },
  });
}

export { handler as GET, handler as POST };
