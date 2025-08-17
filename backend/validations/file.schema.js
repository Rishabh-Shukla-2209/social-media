import { z } from "zod";

export const fileUploadSchema = z.object({
  mimetype: z.enum([
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/jpg",
    "image/jpg",
    "image/avif",
    "video/mkv",
    "video/mp4",
    "video/mov",
    "video/avi"
  ]),
  size: z.number().max(10 * 1024 * 1024), // 10 MB limit
});
