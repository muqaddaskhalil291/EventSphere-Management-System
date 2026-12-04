const mongoose = require('mongoose');

const sessionRegistrationSchema = new mongoose.Schema(
  {
    session: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Session',
      required: [true, 'Session reference is required'],
    },
    attendee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Attendee reference is required'],
    },
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Event reference is required'],
    },
    status: {
      type: String,
      enum: ['Registered', 'Waitlisted', 'Cancelled', 'Attended'],
      default: 'Registered',
    },
    checkedIn: { type: Boolean, default: false },
    checkedInAt: { type: Date },
  },
  { timestamps: true }
);

// One registration per attendee per session
sessionRegistrationSchema.index({ session: 1, attendee: 1 }, { unique: true });

module.exports = mongoose.model('SessionRegistration', sessionRegistrationSchema);
