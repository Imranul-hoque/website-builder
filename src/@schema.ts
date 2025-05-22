import * as z from "zod";
import { Component } from "./lib/store";

export const SignupSchema = z.object({
    username: z.string().min(2, { message: "User name is required." }),
    email: z.string().email({ message: "A valid email is required" }),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .max(64, "Password must be less than 64 characters")
        .regex(/[a-z]/, "Password must contain at least one lowercase letter")
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
        .regex(/[0-9]/, "Password must contain at least one number")
        .regex(/[^a-zA-Z0-9]/, "Password must contain at least one special character")
});


export const SigninSchema = z.object({
    email: z.string().email({ message: "A valid email is required" }),
    password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(64, "Password must be less than 64 characters")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[^a-zA-Z0-9]/, "Password must contain at least one special character")
})

export const verifySchema = z.object({
  pin: z.string().min(6, {
    message: "Your one-time password must be 6 characters.",
  }),
});

export const websiteSchema = z.object({
  name: z.string().min(2, { message: "Name is required" }),
  type: z.string().min(2, { message: "Website Type is required" }),
  description: z.string().min(2, { message: "Description is required" }),
  image : z.string().min(2, { message : "Image is required" })
})

export const updateWebsiteSchema = websiteSchema.extend({
  id: z.string().min(2, { message: "Id field is required" })
})

export const pageSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  image: z.string().min(1),
  websiteId: z.string().min(1),
});

export const ClientPageSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  image: z.string().min(1),
});

export const updatePageSchema = pageSchema.extend({
  id: z.string().min(1),
});



export const editorSchema = z.object({
  pageId: z.string().min(1),
  content: z.any()
});

export const updateEditorSchema = z.object({
  pageId: z.string().min(1),
  content: z.any(),
});