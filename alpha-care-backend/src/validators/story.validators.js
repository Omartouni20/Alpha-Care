import { body, param } from 'express-validator';

export const createStoryValidator = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 120 }).withMessage('Title must be less than 120 characters'),
  body('description').optional().trim().isLength({ max: 500 }).withMessage('Description must be less than 500 characters')
];

export const updateStoryValidator = [
  param('id').isMongoId().withMessage('Invalid story id'),
  body('title').optional().trim().notEmpty().withMessage('Title cannot be empty').isLength({ max: 120 }).withMessage('Title must be less than 120 characters'),
  body('description').optional().trim().isLength({ max: 500 }).withMessage('Description must be less than 500 characters'),
  body('thumbnail').optional().trim().isURL().withMessage('Thumbnail must be a valid URL'),
  body('isActive').optional().isBoolean().withMessage('isActive must be boolean')
];

export const storyIdValidator = [param('id').isMongoId().withMessage('Invalid story id')];
