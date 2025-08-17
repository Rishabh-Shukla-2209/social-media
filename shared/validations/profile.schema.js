import { z } from "zod";

export const profileUpdateSchema = z.object({
  bio: z.string().max(160).optional(),
  displayName: z.string().min(1).max(50).optional(),
  profilePicture: z.string().url().optional(), // uploaded URL
});
