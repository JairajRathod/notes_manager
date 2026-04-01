// lib/validators/user.validator.ts

import { z } from "zod";

export const registerUserValidator = z
  .object({
    name: z
      .string()
      .min(2, "Name must be at least 2 characters")
      .max(50, "Name too long")
      .trim(),

    email: z.string().email("Invalid email format").toLowerCase().trim(),

    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .max(100),

    confirmPassword: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .max(100),

    image: z.string().url().optional().nullable(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
