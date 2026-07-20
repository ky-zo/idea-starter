import { initTRPC, TRPCError } from "@trpc/server";
import type { Database } from "@idea/db/client";
import { getDatabase } from "@idea/db/client";
import { idea, ideaInputSchema } from "@idea/db/schema";
import SuperJSON from "superjson";
import { z } from "zod";

export interface SessionUser {
  id: string;
  email: string;
  name: string;
}

export interface TRPCContext {
  headers: Headers;
  session: { user: SessionUser } | null;
  database: () => Database;
}

export interface TRPCContextInput {
  headers: Headers;
  session: { user: SessionUser } | null;
  database?: () => Database;
}

export function createTRPCContext(input: TRPCContextInput): TRPCContext {
  return {
    ...input,
    database: input.database ?? getDatabase,
  };
}

const t = initTRPC.context<TRPCContext>().create({
  transformer: SuperJSON,
});

export const createTRPCRouter = t.router;
export const publicProcedure = t.procedure;

export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.session) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "You need to sign in to do that.",
    });
  }

  return next({
    ctx: {
      ...ctx,
      session: ctx.session,
    },
  });
});

export const appRouter = createTRPCRouter({
  health: createTRPCRouter({
    check: publicProcedure.query(() => ({
      ok: true,
      service: "web-api",
      checkedAt: new Date(),
    })),
  }),
  starter: createTRPCRouter({
    recommendSurface: publicProcedure
      .input(
        z.object({
          needsCamera: z.boolean().default(false),
          needsOffline: z.boolean().default(false),
          needsStoreDistribution: z.boolean().default(false),
        }),
      )
      .query(({ input }) => {
        const needsMobile = input.needsCamera || input.needsOffline || input.needsStoreDistribution;

        return {
          surface: needsMobile ? ("expo" as const) : ("web" as const),
          reason: needsMobile
            ? "The first version depends on mobile-native behavior."
            : "A link is the fastest way to test this product.",
        };
      }),
  }),
  ideas: createTRPCRouter({
    configured: publicProcedure.query(() => ({
      configured: Boolean(process.env.DATABASE_URL),
    })),
    recent: protectedProcedure.query(({ ctx }) =>
      ctx.database().query.idea.findMany({
        orderBy: (ideas, { desc }) => [desc(ideas.createdAt)],
        limit: 10,
      }),
    ),
    create: protectedProcedure.input(ideaInputSchema).mutation(async ({ ctx, input }) => {
      const [createdIdea] = await ctx
        .database()
        .insert(idea)
        .values({
          ...input,
          ownerId: ctx.session.user.id,
        })
        .returning();

      if (!createdIdea) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "The idea could not be saved.",
        });
      }

      return createdIdea;
    }),
  }),
});

export type AppRouter = typeof appRouter;
