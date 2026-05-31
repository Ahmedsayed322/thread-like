import multer from 'multer';
import { ApiError } from '../utils/Error/ApiError.handler.js';

const storage = multer.diskStorage({
  filename: (req, file, cb) => {
    const uniqueSuffix =
      Date.now() + '-' + crypto.randomUUID() + '-' + file.originalname;
    cb(null, file.fieldname + '-' + uniqueSuffix);
  },
});
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new ApiError('Only image files are allowed', 400), false);
  }
};
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export default upload;
