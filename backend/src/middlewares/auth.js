import JWT from 'jsonwebtoken';
import { ApiError } from '../utils/Error/ApiError.handler.js';
import { envVars } from '../config/config.service.js';
import USER from '../DB/models/user.model.js';
import redis from '../DB/radis.connection.js';
import { redisKeys } from '../utils/helpers/redis.js';

export const UserAuth = async (req, res, next) => {
  try {
    const { authorization } = req.headers;

    if (!authorization) {
      throw new ApiError('missing access Token', 401);
    }

    const [bearer, token] = authorization.split(' ');
    if (bearer !== 'Bearer' || !token) {
      throw new ApiError('Invalid token format', 401);
    }

    const { JWT_SECRET_ACCESS } = envVars;

    const decoded = JWT.verify(token, JWT_SECRET_ACCESS);

    const [user, isRevoked] = await Promise.all([
      USER.findById(decoded._id).select('-password'),
      redis.get(redisKeys.revokeToken(decoded._id, decoded.jti)),
    ]);
    if (!user) {
      throw new ApiError('Unauthorized', 401);
    }
    if (isRevoked) {
      throw new ApiError('user logged out please login again', 401);
    }
    if (user.loggedOut && decoded.iat < Math.floor(user.loggedOut / 1000)) {
      throw new ApiError('user logged out please login again', 401);
    }
    req.user = user;
    req.decoded = decoded;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return next(new ApiError('Token has expired', 401));
    }
    if (error.name === 'JsonWebTokenError') {
      return next(new ApiError('Invalid token', 401));
    }
    return next(error);
  }
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new ApiError('Unauthorized', 401));
    }
    if (!roles.includes(req.user.role)) {
      return next(new ApiError('Forbidden', 403));
    }
    next();
  };
};
