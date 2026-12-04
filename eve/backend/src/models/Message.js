const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Sender is required'],
    },
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Recipient is required'],
    },
    subject: { type: String, trim: true },
    body: {
      type: String,
      required: [true, 'Message body is required'],
      trim: true,
    },
    isRead: { type: Boolean, default: false },
    readAt: { type: Date },
    // Threaded conversation support
    conversationId: { type: String, index: true },
    parentMessage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Message',
      default: null,
    },
  },
  { timestamps: true }
);

// Index for fast inbox queries
messageSchema.index({ recipient: 1, isRead: 1 });
messageSchema.index({ sender: 1 });

// Build conversationId from sorted user IDs for bidirectional fetch
messageSchema.pre('save', function (next) {
  if (!this.conversationId && this.sender && this.recipient) {
    const ids = [this.sender.toString(), this.recipient.toString()].sort();
    this.conversationId = ids.join('_');
  }
  next();
});

module.exports = mongoose.model('Message', messageSchema);
