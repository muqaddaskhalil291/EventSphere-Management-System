const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required'],
      index: true,
    },
    type: {
      type: String,
      enum: ['registration', 'session', 'message', 'reminder', 'update', 'system'],
      default: 'system',
    },
    title: { type: String, trim: true },
    message: {
      type: String,
      required: [true, 'Notification message is required'],
      trim: true,
    },
    isRead: { type: Boolean, default: false },
    readAt: { type: Date },
    link: { type: String }, // optional deep link URL
    relatedId: { type: mongoose.Schema.Types.ObjectId }, // optional event/session/message ref
  },
  { timestamps: true }
);

notificationSchema.index({ user: 1, isRead: 1 });

module.exports = mongoose.model('Notification', notificationSchema);
