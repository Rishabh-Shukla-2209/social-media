import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    recipientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    entityId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    entityModel: {
        type: String,
        enum: ['Like', 'Comment', 'User'],
        required: true
    },

    isRead: {
        type: Boolean,
        default: false
    }
  },
  {
    timestamps: true,
  }
);

notificationSchema.virtual('entity', {
    ref: doc => doc.entityModel,
    localField: entityId,
    foreignField: '_id',
    justOne: true

})

export default mongoose.model("Notification", notificationSchema);
