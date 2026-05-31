import { Redis } from '@upstash/redis';
import { envVars } from '../config/config.service.js';
const redis = new Redis({
  url: envVars.REDIS_URL,
  token: envVars.REDIS_TOKEN,
});
export default redis;
