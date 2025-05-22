import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import { TRPCContext } from "./context";
import { db } from "@/lib/db";




const t = initTRPC.context<TRPCContext>().create({
  transformer: superjson,
});

const isAuthenticated = t.middleware(async ({ ctx, next }) => {
  const clerkId = ctx.userId;

  if (!clerkId) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "User not authenticated",
    });
  }

  const user = await db.user.findUnique({
    where: { clerkId },
  });

  if (!user) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "User not found in database",
    });
  }

  return next({
    ctx: {
      ...ctx,
      userId: user.id, // set to internal DB user.id
      user
    },
  });
});



export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;
export const publicProcedure = t.procedure;
export const protectedProcedure = t.procedure.use(isAuthenticated);

