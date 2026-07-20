import type { BetterAuthOptions, BetterAuthPlugin } from "better-auth";
import { expo } from "@better-auth/expo";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth/minimal";
import { getDatabase } from "@idea/db/client";
import * as schema from "@idea/db/schema";

export interface AuthOptions {
  baseURL: string;
  secret: string;
  github?: {
    clientId: string;
    clientSecret: string;
  };
  plugins?: BetterAuthPlugin[];
}

export function createAuth(options: AuthOptions) {
  const config = {
    appName: "Idea Starter",
    baseURL: options.baseURL,
    secret: options.secret,
    trustedOrigins: [
      "idea-starter://",
      ...(process.env.NODE_ENV === "development"
        ? ["exp://", "exp://**", "exps://", "exps://**"]
        : []),
    ],
    database: drizzleAdapter(getDatabase(), {
      provider: "pg",
      schema,
    }),
    emailAndPassword: {
      enabled: true,
    },
    socialProviders: options.github
      ? {
          github: {
            clientId: options.github.clientId,
            clientSecret: options.github.clientSecret,
          },
        }
      : {},
    plugins: [expo(), ...(options.plugins ?? [])],
  } satisfies BetterAuthOptions;

  return betterAuth(config);
}

export function isAuthConfigured() {
  return Boolean(
    process.env.DATABASE_URL && process.env.BETTER_AUTH_SECRET && process.env.BETTER_AUTH_URL,
  );
}

let authInstance: ReturnType<typeof createAuth> | undefined;

export function getAuth() {
  if (!isAuthConfigured()) {
    throw new Error(
      "Auth is not configured. Set DATABASE_URL, BETTER_AUTH_SECRET, and BETTER_AUTH_URL.",
    );
  }

  const github =
    process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET
      ? {
          clientId: process.env.GITHUB_CLIENT_ID,
          clientSecret: process.env.GITHUB_CLIENT_SECRET,
        }
      : null;

  authInstance ??= createAuth({
    baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
    secret: process.env.BETTER_AUTH_SECRET ?? "",
    ...(github ? { github } : {}),
  });

  return authInstance;
}

export type Auth = ReturnType<typeof createAuth>;
export type Session = Auth["$Infer"]["Session"];
