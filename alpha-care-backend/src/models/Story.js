import mongoose from 'mongoose';

const storySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: ''
    },
    videoUrl: {
      type: String,
      required: true
    },
    thumbnail: {
      type: String,
      default: ''
    },
    publicId: {
      type: String,
      required: true
    },
    duration: {
      type: Number,
      default: 0
    },
    format: {
      type: String,
      default: ''
    },
    bytes: {
      type: Number,
      default: 0
    },
    views: {
      type: Number,
      default: 0
    },
    isActive: {
      type: Boolean,
      default: true
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  { timestamps: true }
);

storySchema.index({ createdAt: -1 });

export default mongoose.model('Story', storySchema);
