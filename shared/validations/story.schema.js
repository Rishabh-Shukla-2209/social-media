import { z } from "zod";

export const storySchema = z.object({
  mediaUrl: z.string().url(),
  caption: z.string().max(220).optional(),
  expiresAt: z.date().optional(),
});
