import { Router } from 'express';
import { authorize, UserAuth } from '../../middlewares/auth.js';
import {
  createPost,
  deletePost,
  deletePostByAdmin,
  getAllPosts,
  getPosts,
  triggerLike,
} from './post.service.js';
import successResponse from '../../utils/responses/success.response.js';
import Validation from '../../middlewares/auth.validation.js';
import { createPostValidation, idValidation } from './posts.validation.js';
import upload from '../../middlewares/multer.js';

const postRouter = Router();
postRouter.post(
  '/',
  upload.single('image'),
  Validation(createPostValidation),
  UserAuth,
  async (req, res, next) => {
 const {post} = await createPost(req);
    successResponse(res, {
      statusCode: 201,
      message: 'post created',
      data: {post:post.toObject()}
    });
  },
);
postRouter.patch(
  '/like/:id',
  Validation(idValidation),
  UserAuth,
  async (req, res, next) => {
    await triggerLike(req.user, req.params.id);
    successResponse(res, {
      statusCode: 200,
      message: 'like toggled',
    });
  },
);

postRouter.get('/', async (req, res, next) => {
  const posts = await getAllPosts(req.query);
  successResponse(res, {
    statusCode: 200,
    message: 'done',
    data: posts,
  });
});
postRouter.get('/myPosts', UserAuth, async (req, res, next) => {
  const posts = await getPosts(req.user, req.query);
  successResponse(res, {
    statusCode: 200,
    message: 'done',
    data: posts,
  });
});
postRouter.delete(
  '/:id',
  Validation(idValidation),
  UserAuth,
  async (req, res, next) => {
    await deletePost(req.user._id, req.params.id);
    successResponse(res, {
      statusCode: 200,
      message: 'post deleted',
    });
  },
);
postRouter.delete(
  '/admin/:id',
  Validation(idValidation),
  UserAuth,
  authorize('admin'),
  async (req, res, next) => {
    await deletePostByAdmin(req.params.id);
    successResponse(res, {
      statusCode: 200,
      message: 'post deleted',
    });
  },
);
export default postRouter;
