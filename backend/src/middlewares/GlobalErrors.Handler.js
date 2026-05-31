import { envVars } from '../config/config.service.js';

import { unlink } from 'fs/promises';
export const GlobalErrorHandler = async (err, req, res, next) => {
  if (req.file?.path) {
    try {
      await unlink(req.file.path);
    } catch (e) {
      console.error('Failed to delete file:', e.message);
    }
  }
  if (req.publicId) {
    try {
      await cloudinary.uploader.destroy(req.publicId);
    } catch (e) {
      console.error('Failed to delete cloud image:', e.message);
    }
  }
  const statusCode = err.statusCode || 500;

  const message = statusCode < 500 ? err.message : 'Internal Server Error';

  const response = { message };

  if (statusCode >= 500 && envVars.NODE_ENV === 'development') {
    response.name = err.name;
    response.stack = err.stack;
  }

  return res.status(statusCode).json(response);
};
