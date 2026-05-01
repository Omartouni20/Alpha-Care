import mongoose from 'mongoose';

const analyticsEventSchema = new mongoose.Schema(
  {
    eventType: {
      type: String,
      enum: ['page_visit', 'section_view'],
      required: true
    },
    page: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 100
    },
    section: {
      type: String,
      trim: true,
      lowercase: true,
      default: ''
    },
    sessionId: {
      type: String,
      trim: true,
      default: ''
    },
    referrer: {
      type: String,
      trim: true,
      default: ''
    },
    userAgent: {
      type: String,
      trim: true,
      default: ''
    },
    ip: {
      type: String,
      trim: true,
      default: ''
    }
  },
  { timestamps: true }
);

analyticsEventSchema.index({ eventType: 1, createdAt: -1 });
analyticsEventSchema.index({ page: 1, createdAt: -1 });
analyticsEventSchema.index({ section: 1, createdAt: -1 });

export default mongoose.model('AnalyticsEvent', analyticsEventSchema);
