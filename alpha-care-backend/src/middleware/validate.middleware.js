import { validationResult } from 'express-validator';
import { ApiError } from '../utils/ApiError.js';

export const validateRequest = (req, _res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();

  const formatted = errors.array().map((error) => ({
    field: error.path,
    message: error.msg
  }));

  next(new ApiError(422, 'Validation error', formatted));
};
