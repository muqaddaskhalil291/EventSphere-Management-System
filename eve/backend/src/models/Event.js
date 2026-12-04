const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: { type: String, trim: true },
    shortDescription: { type: String, trim: true },
    category: {
      type: String,
      enum: ['Technology', 'Healthcare', 'Finance', 'Sustainability', 'Education', 'Other'],
      default: 'Other',
    },
    status: {
      type: String,
      enum: ['Draft', 'Published', 'Active', 'Completed', 'Cancelled'],
      default: 'Draft',
    },
    startDate: { type: Date, required: [true, 'Start date is required'] },
    endDate:   { type: Date, required: [true, 'End date is required'] },
    location: {
      venue:   { type: String, trim: true },
      city:    { type: String, trim: true },
      country: { type: String, trim: true },
      address: { type: String, trim: true },
    },
    capacity: { type: Number, min: 1 },
    totalRegistrations: { type: Number, default: 0 },
    coverImage: { type: String, default: null },
    tags: [{ type: String }],
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Organizer is required'],
    },
    registrationDeadline: { type: Date },
    isPublic: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Auto-generate slug from title if not provided
eventSchema.pre('validate', function (next) {
  if (this.title && !this.slug) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  next();
});

module.exports = mongoose.model('Event', eventSchema);
