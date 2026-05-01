import { Router } from 'express';
import {
  createStory,
  deleteStory,
  getAdminStories,
  getPublicStories,
  incrementStoryView,
  updateStory
} from '../controllers/story.controller.js';
import { adminOnly, protect } from '../middleware/auth.middleware.js';
import { uploadStoryVideo } from '../middleware/upload.middleware.js';
import { validateRequest } from '../middleware/validate.middleware.js';
import {
  createStoryValidator,
  storyIdValidator,
  updateStoryValidator
} from '../validators/story.validators.js';

const router = Router();

router.get('/', getPublicStories);
router.get('/admin', protect, adminOnly, getAdminStories);
router.post('/', protect, adminOnly, uploadStoryVideo, createStoryValidator, validateRequest, createStory);
router.patch('/:id', protect, adminOnly, updateStoryValidator, validateRequest, updateStory);
router.delete('/:id', protect, adminOnly, storyIdValidator, validateRequest, deleteStory);
router.post('/:id/view', storyIdValidator, validateRequest, incrementStoryView);

export default router;
