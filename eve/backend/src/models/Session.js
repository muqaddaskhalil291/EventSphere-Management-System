const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Event reference is required'],
    },
    title: {
      type: String,
      required: [true, 'Session title is required'],
      trim: true,
    },
    description: { type: String, trim: true },
    type: {
      type: String,
      enum: ['Keynote', 'Workshop', 'Panel', 'Networking', 'Competition', 'Other'],
      default: 'Other',
    },
    topic: { type: String, trim: true },
    speaker: { type: String, trim: true },
    speakerBio: { type: String, trim: true },
    date: { type: Date, required: [true, 'Session date is required'] },
    startTime: { type: String, required: [true, 'Start time is required'] },
    endTime:   { type: String, required: [true, 'End time is required'] },
    location:  { type: String, trim: true },
    capacity:  { type: Number, min: 1, default: 100 },
    totalRegistrations: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['Scheduled', 'Live', 'Completed', 'Cancelled'],
      default: 'Scheduled',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Session', sessionSchema);
