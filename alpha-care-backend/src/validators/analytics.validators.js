import { body } from 'express-validator';

const sharedFields = [
  body('page').trim().notEmpty().withMessage('Page is required').isLength({ max: 100 }).withMessage('Page must be less than 100 characters'),
  body('sessionId').optional().trim().isLength({ max: 200 }).withMessage('sessionId is too long'),
  body('referrer').optional().trim().isLength({ max: 2048 }).withMessage('Referrer is too long')
];

export const trackVisitValidator = [...sharedFields];

export const trackSectionViewValidator = [
  ...sharedFields,
  body('section').trim().notEmpty().withMessage('Section is required').isLength({ max: 100 }).withMessage('Section must be less than 100 characters')
];
