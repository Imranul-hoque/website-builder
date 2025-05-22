import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "../init";
import { TRPCError } from "@trpc/server";
import { db } from "@/lib/db";

export const userRoute = createTRPCRouter({
  getCurrentUser: publicProcedure
    .input(
      z.object({
        userId: z.string().min(1, "User ID is required"),
      })
    )
    .query(async ({ input }) => {
      try {
        const { userId } = input;

        const currentUser = await db.user.findUnique({
          where: {
            clerkId: userId,
          },
        });

        return currentUser;
      } catch (error) {
        console.log(error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Unable to fetch user",
        });
      }
    }),
});