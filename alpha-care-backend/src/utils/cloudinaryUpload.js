import cloudinary from '../config/cloudinary.js';
import { ApiError } from './ApiError.js';

export const uploadBufferToCloudinary = (buffer, options = {}) => {
  return new Promise((resolve, reject) => {
    if (!buffer) {
      reject(new ApiError(400, 'No file buffer provided'));
      return;
    }

    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: 'video',
        folder: 'alpha-care/stories',
        overwrite: true,
        ...options
      },
      (error, result) => {
        if (error) {
          reject(new ApiError(500, error.message || 'Cloudinary upload failed'));
          return;
        }
        resolve(result);
      }
    );

    stream.end(buffer);
  });
};

export const deleteCloudinaryAsset = async (publicId, resourceType = 'video') => {
  if (!publicId) return null;
  return cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
};
