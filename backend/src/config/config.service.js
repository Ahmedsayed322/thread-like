import { configDotenv } from 'dotenv';
import { resolve } from 'path';

configDotenv({ path: resolve('./src/config/.env') });
const port = process.env.PORT;
const DB_URI = process.env.DB_URI;
const NODE_ENV = process.env.NODE_ENV;
const JWT_SECRET_ACCESS = process.env.JWT_SECRET_ACCESS;
const JWT_SECRET_REFRESH = process.env.JWT_SECRET_REFRESH;
const CLOUDINARY_CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY;
const CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET;
const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
export const envVars = {
  port,
  DB_URI,
  NODE_ENV,
  JWT_SECRET_ACCESS,
  JWT_SECRET_REFRESH,
  CLOUDINARY_CLOUD_NAME,
  CLOUDINARY_API_KEY,
  CLOUDINARY_API_SECRET,
  REDIS_URL ,
  REDIS_TOKEN,
};
