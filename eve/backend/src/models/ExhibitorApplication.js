const mongoose = require('mongoose');

const exhibitorApplicationSchema = new mongoose.Schema(
  {
    exhibitor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Exhibitor user reference is required'],
    },
    exhibitorProfile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ExhibitorProfile',
    },
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Event reference is required'],
    },
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    contactPerson: {
      type: String,
      required: [true, 'Contact person is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Contact email is required'],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      trim: true,
    },
    requestedBoothType: {
      type: String,
      trim: true,
    },
    productsDescription: {
      type: String,
      trim: true,
    },
    specialRequirements: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected', 'Withdrawn'],
      default: 'Pending',
    },
    boothNumber: {
      type: String,
      trim: true,
      default: null,
    },
    applicationDate: {
      type: Date,
      default: Date.now,
    },
    rejectionReason: {
      type: String,
      trim: true,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent multiple pending/approved applications for the same event by the same exhibitor
exhibitorApplicationSchema.index({ event: 1, exhibitor: 1 }, { unique: true });

module.exports = mongoose.model('ExhibitorApplication', exhibitorApplicationSchema);
