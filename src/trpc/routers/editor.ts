import { z } from "zod";
import { db } from "@/lib/db";
import { TRPCError } from "@trpc/server";
import { createTRPCRouter, protectedProcedure } from "../init";
import { editorSchema, updateEditorSchema } from "@/@schema";
import { Prisma } from "@prisma/client";

export const editorRouter = createTRPCRouter({
  create: protectedProcedure
    .input(editorSchema)
    .mutation(async ({ ctx, input }) => {
      const page = await db.page.findFirst({
        where: {
          id: input.pageId,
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

      const existing = await db.editor.findUnique({
        where: { pageId: input.pageId },
      });

      if (existing) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "Editor already exists for this page.",
        });
      }

      const editor = await db.editor.create({
        data: {
          pageId: input.pageId,
          content: input.content
        },
      });

      return { id: editor.id };
    }),
  get: protectedProcedure
    .input(z.object({ pageId: z.string().min(1) }))
    .query(async ({ ctx, input }) => {
      const page = await db.page.findFirst({
        where: {
          id: input.pageId,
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

      const editor = await db.editor.findUnique({
        where: { pageId: input.pageId },
      });

      if (!editor) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Editor not found",
        });
      }

      return editor;
    }),
  update: protectedProcedure
    .input(updateEditorSchema)
    .mutation(async ({ ctx, input }) => {
      const page = await db.page.findFirst({
        where: {
          id: input.pageId,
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

      const updated = await db.editor.update({
        where: { pageId: input.pageId },
        data: { content: input.content },
      });

      return { id: updated.id };
    }),
  delete: protectedProcedure
    .input(z.object({ pageId: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      const page = await db.page.findFirst({
        where: {
          id: input.pageId,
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

      await db.editor.delete({
        where: { pageId: input.pageId },
      });

      return { message: "Editor deleted" };
    }),
});