import "server-only";

import type { Session } from "@idea/auth";
import { getAuth, isAuthConfigured } from "@idea/auth";

export async function getOptionalSession(headers: Headers): Promise<Session | null> {
  if (!isAuthConfigured()) return null;
  return getAuth().api.getSession({ headers });
}
