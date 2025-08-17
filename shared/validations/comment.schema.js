import { z } from "zod";

export const createCommentSchema = z.object({
  postId: z.string().min(10),
  text: z.string().min(1).max(500),
});
