import multer from 'multer';
import { ApiError } from '../utils/ApiError.js';

const storage = multer.memoryStorage();

const fileFilter = (_req, file, cb) => {
  if (!file.mimetype.startsWith('video/')) {
    cb(new ApiError(400, 'Only video files are allowed'));
    return;
  }
  cb(null, true);
};

export const uploadStoryVideo = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 100 * 1024 * 1024
  }
}).single('video');
