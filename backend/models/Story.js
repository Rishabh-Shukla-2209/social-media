import { Schema, model } from 'mongoose';

const storySchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    mediaUrl: {
      type: String,
      required: true,
    },

    caption: {
      type: String,
      default: '',
    },

    storyType: {
      type: String,
      enum: ['image', 'video'],
      required: true,
    },

    viewers: [
      {
        type: Schema.Types.ObjectId,
        ref: 'User',
      }
    ],

    expiresAt: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

storySchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const Story = model('Story', storySchema);
export default Story;
