const mongoose = require('mongoose');

const attendeeProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required'],
      unique: true,
    },
    firstName: { type: String, trim: true },
    lastName:  { type: String, trim: true },
    phone:     { type: String, trim: true },
    organization: { type: String, trim: true },
    jobTitle:  { type: String, trim: true },
    industry:  { type: String, trim: true },
    bio:       { type: String, trim: true },
    interests: [{ type: String }],
    avatar:    { type: String, default: null },
    profileCompleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AttendeeProfile', attendeeProfileSchema);
