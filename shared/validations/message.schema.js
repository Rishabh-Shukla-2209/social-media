import { z } from "zod";

export const messageSchema = z.object({
  conversationId: z.string().min(10),
  text: z.string().max(2000).optional(),
  mediaUrl: z.string().url().optional(),
});
