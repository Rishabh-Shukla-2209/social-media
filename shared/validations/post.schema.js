import { z } from "zod";

export const createPostSchema = z.object({
  caption: z.string().max(2200).optional(),
  image: z.string().url(), // stored URL or Cloudinary link
  hashtags: z.array(z.string()).optional(),
});

export const likeSchema = z.object({
  postId: z.string().min(10),
});
