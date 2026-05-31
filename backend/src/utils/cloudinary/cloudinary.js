import { v2 as cloud } from 'cloudinary';
import { envVars } from '../../config/config.service.js';

cloud.config({
  cloud_name: envVars.CLOUDINARY_CLOUD_NAME,
  api_key: envVars.CLOUDINARY_API_KEY,
  api_secret: envVars.CLOUDINARY_API_SECRET,
  secure: true,
});

export default cloud;
