import { auth } from "@clerk/nextjs/server";
import { cache } from "react";

export const createTRPCContext = cache(async () => {
  const { userId, sessionId } = await auth();

  return {
    userId,
    sessionId,
  };
});

export type TRPCContext = Awaited<ReturnType<typeof createTRPCContext>>;
