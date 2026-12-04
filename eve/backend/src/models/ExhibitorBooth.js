const mongoose = require('mongoose');

const exhibitorBoothSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Event reference is required'],
    },
    exhibitor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Exhibitor user reference is required'],
    },
    exhibitorProfile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ExhibitorProfile',
    },
    boothNumber: {
      type: String,
      required: [true, 'Booth number is required'],
      trim: true,
    },
    zone: { type: String, trim: true },
    status: {
      type: String,
      enum: ['available', 'reserved', 'occupied', 'cancelled'],
      default: 'reserved',
    },
    boothSize: {
      type: String,
      enum: ['Small', 'Medium', 'Large', 'XLarge'],
      default: 'Medium',
    },
    price: {
      type: Number,
      default: 0,
    },
    products: [{ type: String }],
    notes: { type: String, trim: true },
  },
  { timestamps: true }
);

// Compound index: each exhibitor can only have one booth per event
exhibitorBoothSchema.index({ event: 1, exhibitor: 1 }, { unique: true });
exhibitorBoothSchema.index({ event: 1, boothNumber: 1 }, { unique: true });

module.exports = mongoose.model('ExhibitorBooth', exhibitorBoothSchema);
