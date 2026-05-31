import { Router } from 'express';

import successResponse from '../../utils/responses/success.response.js';
import {
  login,
  logOut,
  refreshToken,
  register,
  updateData,
  uploadProfile,
} from './auth.service.js';
import { authorize, UserAuth } from '../../middlewares/auth.js';
import Validation from '../../middlewares/auth.validation.js';
import {
  loginValidation,
  logoutValidation,
  registerValidation,
  updateProfile,
  uploadProfileValidation,
} from './auth.validation.js';
import upload from '../../middlewares/multer.js';

const authRouter = Router();
////////////////////////////////////////////////
authRouter.post(
  '/register',
  Validation(registerValidation),
  async (req, res, next) => {
    const tokens = await register(req.body);
    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    successResponse(res, {
      message: 'user created successfully',
      statusCode: 201,
      data: { accessToken: tokens.accessToken },
    });
  },
);
// login
authRouter.post(
  '/login',
  Validation(loginValidation),
  async (req, res, next) => {
    const tokens = await login(req.body);
    res.cookie('refreshToken', {value:tokens.refreshToken,exp:tokens.exp}, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    successResponse(res, {
      
      message: 'user logged in successfully',
      statusCode: 200,
      data: { accessToken: tokens.accessToken },
    });
  },
);
// get user data
authRouter.get('/getData', UserAuth, (req, res, next) => {
  const user = req.user
  user.password=undefined
  successResponse(res, {
    message: 'done',
    statusCode: 200,
    data: { user: user },
  });
});
// logout
authRouter.delete('/logout', UserAuth,Validation(logoutValidation),async (req, res) => {
  await logOut(req);
  res.clearCookie('refreshToken');
  successResponse(res, {
    message: 'Logged out successfully',
  });
});
//update data
authRouter.patch(
  '/Edit',
  UserAuth,
  Validation(updateProfile),
  async (req, res, next) => {
    await updateData(req);
    return successResponse(res, {
      message: 'done',
      statusCode: 200,
    });
  },
);
// upload profile photo
authRouter.post(
  '/upload/profile',
  UserAuth,

  upload.single('profile'),
  Validation(uploadProfileValidation),
  async (req, res, next) => {
    await uploadProfile(req);

    successResponse(res, {
      message: 'photo uploaded successfully',
      statusCode: 200,
    });
  },
);
// refresh token
authRouter.get('/refresh-token', async (req, res, next) => {
  const tokens = await refreshToken(req);
  res.json(tokens);
});
/////////////////////////////////////////////////////////////
export default authRouter;
