import Story from '../models/Story.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { deleteCloudinaryAsset, uploadBufferToCloudinary } from '../utils/cloudinaryUpload.js';

export const createStory = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, 'Video file is required');
  }

  const uploadResult = await uploadBufferToCloudinary(req.file.buffer, {
    public_id: `story_${Date.now()}`
  });

  const story = await Story.create({
    title: req.body.title,
    description: req.body.description || '',
    videoUrl: uploadResult.secure_url,
    thumbnail: uploadResult.secure_url?.replace(/\.[^.]+$/, '.jpg') || '',
    publicId: uploadResult.public_id,
    duration: uploadResult.duration || 0,
    format: uploadResult.format || '',
    bytes: uploadResult.bytes || 0,
    uploadedBy: req.user._id
  });

  res.status(201).json({
    success: true,
    message: 'Story created successfully',
    data: story
  });
});

export const getPublicStories = asyncHandler(async (_req, res) => {
  const stories = await Story.find({ isActive: true })
    .sort({ createdAt: -1 })
    .select('-publicId');

  res.json({ success: true, data: stories });
});

export const getAdminStories = asyncHandler(async (_req, res) => {
  const stories = await Story.find()
    .sort({ createdAt: -1 })
    .populate('uploadedBy', 'email role');

  res.json({ success: true, data: stories });
});

export const updateStory = asyncHandler(async (req, res) => {
  const story = await Story.findById(req.params.id);
  if (!story) {
    throw new ApiError(404, 'Story not found');
  }

  const allowedFields = ['title', 'description', 'thumbnail', 'isActive'];
  for (const key of allowedFields) {
    if (req.body[key] !== undefined) {
      story[key] = req.body[key];
    }
  }

  await story.save();

  res.json({
    success: true,
    message: 'Story updated successfully',
    data: story
  });
});

export const deleteStory = asyncHandler(async (req, res) => {
  const story = await Story.findById(req.params.id);
  if (!story) {
    throw new ApiError(404, 'Story not found');
  }

  await deleteCloudinaryAsset(story.publicId, 'video');
  await story.deleteOne();

  res.json({
    success: true,
    message: 'Story deleted successfully'
  });
});

export const incrementStoryView = asyncHandler(async (req, res) => {
  const story = await Story.findByIdAndUpdate(
    req.params.id,
    { $inc: { views: 1 } },
    { new: true }
  ).select('views');

  if (!story) {
    throw new ApiError(404, 'Story not found');
  }

  res.json({
    success: true,
    message: 'Story view counted',
    data: story
  });
});
