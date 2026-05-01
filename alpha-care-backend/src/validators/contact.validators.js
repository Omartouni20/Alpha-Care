import { body, param } from 'express-validator';

export const createContactValidator = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }).withMessage('Name must be less than 100 characters'),
  body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('phone').optional().trim().isLength({ max: 30 }).withMessage('Phone must be less than 30 characters'),
  body('message').trim().notEmpty().withMessage('Message is required').isLength({ max: 5000 }).withMessage('Message must be less than 5000 characters')
];

export const contactIdValidator = [param('id').isMongoId().withMessage('Invalid contact id')];

export const updateContactStatusValidator = [
  param('id').isMongoId().withMessage('Invalid contact id'),
  body('status').isIn(['new', 'read', 'replied']).withMessage('Status must be one of new, read, replied')
];
