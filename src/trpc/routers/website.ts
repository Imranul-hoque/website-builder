import { updateWebsiteSchema, websiteSchema } from "@/@schema";
import { createTRPCRouter, protectedProcedure } from "../init";
import { db } from "@/lib/db";
import { TRPCError } from "@trpc/server";
import { z } from "zod";


export const websiteRouter = createTRPCRouter({
  create: protectedProcedure
    .input(websiteSchema)
    .mutation(async ({ ctx, input }) => {
      try {
        const data = await db.website.create({
          data: {
            ...input,
            userId: ctx.userId,
          },
        });

        return { id: data.id };
      } catch (err) {
        console.error("Create website error:", err);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to create website",
        });
      }
    }),
  getAll: protectedProcedure.query(async ({ ctx }) => {
    const { userId } = ctx;

    if (!userId) {
      throw new TRPCError({ code: "UNAUTHORIZED" });
    }

    const websites = await db.website.findMany({
      where: {
        userId: ctx.userId,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    if (!websites) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Unable to fetch website",
      });
    }

    return websites;
  }),
  updateWebsite: protectedProcedure
    .input(updateWebsiteSchema)
    .mutation(async ({ ctx, input }) => {
      try {
        const existingWebsite = await db.website.findFirst({
          where: {
            id: input.id,
            userId: ctx.userId,
          },
        });

        if (!existingWebsite) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message:
              "Website not found or you do not have permission to update it.",
          });
        }

        const updated = await db.website.update({
          where: { id: input.id },
          data: {
            name: input.name,
            description: input.description,
            type: input.type,
            image: input.image,
          },
        });

        return { id: updated.id };
      } catch (error) {
        console.error("Update website error:", error);

        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Unable to update website",
        });
      }
    }),
  deleteWebsite: protectedProcedure
    .input(
      z.object({ id: z.string().min(2, { message: "Id field is required" }) })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        const existingWebsite = await db.website.findFirst({
          where: {
            id: input.id,
            userId: ctx.userId,
          },
        });

        if (!existingWebsite) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message:
              "Website not found or you do not have permission to delete it.",
          });
        }

        await db.website.delete({
          where: { id: input.id },
        });

        return { message: "Successfully deleted" };
      } catch (error) {
        console.error("Delete website error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Unable to delete website",
        });
      }
    }),
});