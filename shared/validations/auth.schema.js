import { z } from "zod";

export const registerSchema = z
  .object({
    name: z.string().min(2, "Name is too short").max(30),
    username: z.string().min(3).max(30),
    email: z.email("Invalid email"),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .max(128),
  })

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(6, "The password must be at least 6 characters long."),
});

export const forgotPasswordSchema = z.object({
  email: z.email(),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(10),
  newPassword: z.string().min(6).max(128),
});
