export const redisKeys = {
  revokeToken: (userId, jti) => `revokeToken::${userId}::${jti}`,
  getAllRevokedTokens: (email) => `revokeToken::${email}::*`,
  userCache: (id) => `user:cache:${id}`,
};
