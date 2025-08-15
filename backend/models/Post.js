import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    imageUrl: {
      type: String,
      required: true,
    },

    caption: String,

    commentsCount: Number,

    likesCount: Number,

    hashtags: [
      {
        hashtag: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Hashtag",
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Post", postSchema);
