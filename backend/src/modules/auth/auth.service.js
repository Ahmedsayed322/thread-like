import { compare } from 'bcrypt';
import USER from '../../DB/models/user.model.js';
import { ApiError } from '../../utils/Error/ApiError.handler.js';
import cloud from '../../utils/cloudinary/cloudinary.js';
import { unlink } from 'fs/promises';
import JWT from 'jsonwebtoken';

import { envVars } from '../../config/config.service.js';
import redis from '../../DB/radis.connection.js';
import { randomUUID } from 'crypto';
import { redisKeys } from '../../utils/helpers/redis.js';
import { logger } from '../../utils/logger/logger.js';

const defaultImages = {
  male: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
  female: 'https://cdn-icons-png.flaticon.com/512/3135/3135789.png',
};
const backgroundOperation = (fn) => {
  fn().catch((err) => logger.error(err));
};
export const register = async ({ email, username, password, gender }) => {
  const isExist = await USER.findOne({ email });
  if (isExist) {
    throw new ApiError('user already exists', 409);
  }
  const user = await USER.create({
    email: email.toLowerCase(),
    username,
    gender,
    password: await USER.hashPassword(password),
    profile: {
      secureUrl: gender === 'male' ? defaultImages.male : defaultImages.female,
    },
  });
  const jti = randomUUID();
  const refreshToken = user.generateToken('refresh', jti);
  const accessToken = user.generateToken('access', jti);
  return { refreshToken, accessToken };
};
export const login = async ({ email, password }) => {
  email = email.toLowerCase();
  const user = await USER.findOne({ email }).select('+password');
  if (!user) {
    throw new ApiError('invalid email/password', 400);
  }
  const isValid = await compare(password, user.password);
  if (!isValid) {
    throw new ApiError('invalid email/password', 400);
  }
  const jti = randomUUID();
  const accessToken = user.generateToken('access', jti);
  const refreshToken = user.generateToken('refresh', jti);
  const { exp } = JWT.decode(refreshToken);

  return { accessToken, refreshToken, exp };
};
export const refreshToken = async ({ cookies }) => {
  if (!cookies?.refreshToken) {
    throw new ApiError('No refresh token provided', 400);
  }
  const token = cookies.refreshToken.value;
  console.log(cookies.refreshToken);
  
  const { JWT_SECRET_REFRESH } = envVars;
  const decoded = JWT.verify(token, JWT_SECRET_REFRESH);
  const user = await USER.findById(decoded._id);
  if (!user) {
    throw new ApiError('Unauthorized', 401);
  }

  if (user.loggedOut && decoded.iat < Math.floor(user.loggedOut / 1000)) {
    throw new ApiError('user logged out please login again', 401);
  }
  const isRevoked = await redis.get(
    redisKeys.revokeToken(user.email, decoded.jti),
  );
  if (isRevoked) {
    throw new ApiError('user logged out please login again', 401);
  }
  const accessToken = user.generateToken('access', decoded.jti);
  return { accessToken };
};
export const uploadProfile = async (req) => {
  const { file, user } = req;

  const { public_id, secure_url } = await cloud.uploader.upload(file.path, {
    folder: 'thread/users/profiles',
    public_id: `${user._id}`,
    overwrite: true,
  });
  req.publicId = public_id;
  user.profile = {
    publicId: public_id,
    secureUrl: secure_url,
  };
  await user.save();
  await unlink(file.path);
};
export const updateData = async (req) => {
  const { body } = req;
  const userObj = req.user;
  const user = await USER.findById(userObj._id).select('+password');
  if (body.password) {
    const [isMatched, isMatchedForOldPassword] = await Promise.all([
      user.compareHashing(body.password, user.password),
      user.compareHashing(body.newPassword, user.password),
    ]);

    if (!isMatched) throw new ApiError('invalid Password', 400);
    if (isMatchedForOldPassword)
      throw new ApiError('old password is matching new password', 400);
    user.password = await user.hashPassword(body.newPassword);
    user.loggedOut = Date.now();
    backgroundOperation(async () => {
      const keys = await redis.keys(redisKeys.getAllRevokedTokens(user._id));
      if (keys.length) {
        await redis.del(keys);
      }
    });
  }
  if (body.username) {
    user.username = body.username;
  }
  await user.save({ validateModifiedOnly: true });
};
export const logOut = async ({ decoded, user, query, cookies }) => {
  if (query.all) {
    user.loggedOut = Date.now();
    backgroundOperation(async () => {
      const keys = await redis.keys(redisKeys.getAllRevokedTokens(user._id));
      if (keys.length) {
        await redis.del(keys);
      }
    });
    await user.save();
    return;
  }
  const ttl = cookies.refreshToken.exp - Math.floor(Date.now() / 1000);
  if (ttl <= 0) return;
  backgroundOperation(async () => {
    await redis.set(redisKeys.revokeToken(user._id, decoded.jti), true, {
      ex: ttl,
    });
  });
};
