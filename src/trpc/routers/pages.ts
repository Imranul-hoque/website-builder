import { TRPCError } from "@trpc/server";
import { createTRPCRouter, protectedProcedure } from "../init";
import { db } from "@/lib/db";
import { pageSchema, updatePageSchema } from "@/@schema";
import { z } from "zod";

export const pagesRouter = createTRPCRouter({
  create: protectedProcedure
    .input(pageSchema)
    .mutation(async ({ ctx, input }) => {
      try {
        const website = await db.website.findFirst({
          where: {
            id: input.websiteId,
            userId: ctx.userId,
          },
        });

        if (!website) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "Website not found or access denied.",
          });
        }

        const page = await db.page.create({
          data: {
            name: input.name,
            description: input.description,
            image: input.image,
            websiteId: input.websiteId,
          },
        });

        return { id: page.id };
      } catch (error) {
        console.error("Create page error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to create page",
        });
      }
    }),
  getAll: protectedProcedure
    .input(z.object({ websiteId: z.string() }))
    .query(async ({ ctx, input }) => {
      try {
        const pages = await db.page.findMany({
          where: {
            websiteId: input.websiteId,
            website: {
              userId: ctx.userId,
            },
          },
          orderBy: { createdAt: "desc" },
        });

        return pages;
      } catch (error) {
        console.error("Fetch pages error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to fetch pages",
        });
      }
    }),
  update: protectedProcedure
    .input(updatePageSchema)
    .mutation(async ({ ctx, input }) => {
      try {
        const page = await db.page.findFirst({
          where: {
            id: input.id,
            website: {
              userId: ctx.userId,
            },
          },
        });

        if (!page) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "Page not found or access denied.",
          });
        }

        const updated = await db.page.update({
          where: { id: input.id },
          data: {
            name: input.name,
            description: input.description,
            image: input.image,
          },
        });

        return { id: updated.id };
      } catch (error) {
        console.error("Update page error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to update page",
        });
      }
    }),
  delete: protectedProcedure
    .input(z.object({ id: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      try {
        const page = await db.page.findFirst({
          where: {
            id: input.id,
            website: {
              userId: ctx.userId,
            },
          },
        });

        if (!page) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "Page not found or access denied.",
          });
        }

        await db.page.delete({ where: { id: input.id } });

        return { message: "Successfully deleted" };
      } catch (error) {
        console.error("Delete page error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to delete page",
        });
      }
    }),
});