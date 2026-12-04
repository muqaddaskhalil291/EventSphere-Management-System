const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Event reference is required'],
    },
    attendee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Attendee user reference is required'],
    },
    registrationCode: {
      type: String,
      unique: true,
      uppercase: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Cancelled', 'Attended'],
      default: 'Pending',
    },
    ticketType: {
      type: String,
      enum: ['Standard', 'VIP', 'Student', 'Exhibitor'],
      default: 'Standard',
    },
    checkedIn: { type: Boolean, default: false },
    checkedInAt: { type: Date },
  },
  { timestamps: true }
);

// One attendee per event
registrationSchema.index({ event: 1, attendee: 1 }, { unique: true });

// Auto-generate registration code before saving
registrationSchema.pre('save', function (next) {
  if (!this.registrationCode) {
    const prefix = 'EVS';
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    const ts = Date.now().toString(36).toUpperCase().slice(-4);
    this.registrationCode = `${prefix}-${random}-${ts}`;
  }
  next();
});

module.exports = mongoose.model('Registration', registrationSchema);
