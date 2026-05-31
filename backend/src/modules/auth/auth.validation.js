import Joi from 'joi';

const localValidations = {
  username: Joi.string().min(3).max(30).messages({
    'string.min': 'Username must be at least 3 characters long',
    'string.max': 'Username must be at most 30 characters long',
    'any.required': 'Username is required',
  }),
  password: Joi.string().min(6).messages({
    'string.min': 'Password must be at least 6 characters long',
    'any.required': 'Password is required',
  }),
};

export const registerValidation = Joi.object({
  body: Joi.object({
    username: localValidations.username.required(),
    email: Joi.string().trim().email().required().messages({
      'string.email': 'Email must be a valid email address',
      'any.required': 'Email is required',
      'string.empty': 'Email cannot be empty',
    }),
    password: localValidations.password.required(),
    cPassword: Joi.string().required().valid(Joi.ref('password')).messages({
      'any.only': 'Confirm password must match password',
      'any.required': 'Confirm password is required',
    }),

    gender: Joi.string().valid('male', 'female').required().messages({
      'any.only': 'Gender must be either male or female',
      'any.required': 'Gender is required',
    }),
  })
    .required()
    .unknown(false)
    .messages({
      'object.base': 'Request body must be an object',
      'any.required': 'Request body is required',
      'object.unknown': 'Request body contains unknown fields',
    }),
});
export const loginValidation = Joi.object({
  body: Joi.object({
    email: Joi.string().email().required().messages({
      'any.required': 'Email is required',
    }),
    password: Joi.string().min(6).required().messages({
      'any.required': 'Password is required',
    }),
  })
    .required()
    .messages({
      'object.base': 'Request body must be an object',
      'any.required': 'Request body is required',
    }),
});
export const uploadProfileValidation = Joi.object({
  file: Joi.object({
    fieldname: Joi.string().valid('profile').required(),
    originalname: Joi.string().required(),
    mimetype: Joi.string()
      .valid('image/png', 'image/jpeg', 'image/jpg', 'image/webp')
      .required()
      .messages({
        'any.only': 'Only png, jpg, jpeg, webp images are allowed',
      }),
    size: Joi.number()
      .max(5 * 1024 * 1024) // 2MB
      .required()
      .messages({
        'number.max': 'Image size must be less than 2MB',
      }),
    path: Joi.string().required(),
  })
    .unknown(true)
    .required()
    .messages({
      'any.required': 'Profile image is required',
      'object.base': 'File must be an object',
    }),
});
export const updateProfile = Joi.object({
  body: Joi.object({
    username: localValidations.username,
    newPassword: localValidations.password,
    cPassword: Joi.string().when('newPassword', {
      is: Joi.exist(),
      then: Joi.required().valid(Joi.ref('newPassword')).messages({
        'any.only': 'Confirm password must match new password',
        'any.required': 'Confirm password is required',
      }),
      otherwise: Joi.forbidden().messages({
        'any.unknown':
          'Confirm password is allowed only when new password exists',
      }),
    }),
    password: Joi.string().when('newPassword', {
      is: Joi.exist(),
      then: Joi.required().messages({
        'any.required': 'Old password is required',
      }),
      otherwise: Joi.forbidden().messages({
        'any.unknown': 'Old password is allowed only when new password exists',
      }),
    }),
  })
    .min(1)
    .required()
    .messages({
      'any.required': 'body is missing',
      'object.min': 'provide at least one change',
    }),
});
export const logoutValidation = Joi.object({
  query: Joi.object({
    all: Joi.boolean().valid(true),
  }),
});
