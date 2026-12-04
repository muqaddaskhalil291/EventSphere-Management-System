const mongoose = require('mongoose');

const bookmarkSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required'],
      unique: true,
      index: true,
    },
    sessions: [{ type: String }],
    exhibitors: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Bookmark', bookmarkSchema);
