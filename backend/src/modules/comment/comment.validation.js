import Joi from 'joi';

export const createCommentValidation = Joi.object({
  body: Joi.object({
    content: Joi.string().required(),
  }),
  params: Joi.object({
    postId: Joi.string().hex().length(24).required(),
  }),
});
export const updateCommentValidation = Joi.object({
  body: Joi.object({
    content: Joi.string().required(),
  }),
  params: Joi.object({
    commentId: Joi.string().hex().length(24).required(),
  }),
});
