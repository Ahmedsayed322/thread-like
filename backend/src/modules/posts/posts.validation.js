import Joi from 'joi';

export const createPostValidation = Joi.object({
  body: Joi.object({
    content: Joi.string().min(10).messages({
      'string.min': 'Content must be at least 10 characters long',
      'any.required': 'Content is required',
    }),
  })
    .required()
    .unknown(false)
    .messages({
      'object.base': 'Request body must be an object',
      'any.required': 'Request body is required',
      'object.unknown': 'Request body contains unknown fields',
    }),
  file: Joi.object({
    fieldname: Joi.string().valid('image').required(),
    originalname: Joi.string().required(),
    mimetype: Joi.string()
      .valid('image/png', 'image/jpeg', 'image/jpg', 'image/webp')
      .required()
      .messages({
        'any.only': 'Only png, jpg, jpeg, webp images are allowed',
      }),
    size: Joi.number()
      .max(5 * 1024 * 1024) 
      .required()
      .messages({
        'number.max': 'Image size must be less than 5MB',
      }),
    path: Joi.string().required(),
  })
    .unknown(true)
    .messages({
      'any.required': 'image image is required',
      'object.base': 'File must be an object',
    }),
})
  .min(1)
  .messages({
    'object.min': 'empty posts not allowed',
  });
export const idValidation = Joi.object({
  params: Joi.object({
    id: Joi.string().hex().length(24).required().messages({
      'string.hex': 'ID must be a valid hexadecimal string',
      'string.length': 'ID must be 24 characters long',
      'any.required': 'ID is required',
    }),
  })
    .required()
    .messages({
      'object.base': 'Request params must be an object',
      'any.required': 'Request params is required',
      'object.unknown': 'Request params contains unknown fields',
    }),
});

