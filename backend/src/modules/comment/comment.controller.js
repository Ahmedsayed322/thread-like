import { Router } from 'express';
import successResponse from '../../utils/responses/success.response.js';
import {
  createComment,
  deleteComment,
  getPostComments,
  updateComment,
} from './comment.service.js';
import { UserAuth } from '../../middlewares/auth.js';
import Validation from '../../middlewares/auth.validation.js';
import {
  createCommentValidation,
  updateCommentValidation,
} from './comment.validation.js';

const commentRouter = Router();
commentRouter.post(
  '/:postId',
  UserAuth,
  // Validation(createCommentValidation),
  UserAuth,
  async (req, res, next) => {
    const comment = await createComment(req);
    return successResponse(res, {
      statusCode: 201,
      message: 'comment created',
      data: { comment },
    });
  },
);
commentRouter.get('/:postId', async (req, res, next) => {
  const comments = await getPostComments(req);
  return successResponse(res, {
    statusCode: 201,
    message: 'comment created',
    data: { comments },
  });
});

commentRouter.delete('/:commentId', UserAuth, async (req, res, next) => {
  await deleteComment(req);
  return successResponse(res, {
    statusCode: 200,
    message: 'comment deleted',
  });
});
commentRouter.put(
  '/:commentId',
  Validation(updateCommentValidation),
  UserAuth,
  async (req, res, next) => {
    const comment = await updateComment(req);
    return successResponse(res, {
      statusCode: 200,
      message: 'comment updated',
      data: { comment },
    });
  },
);
export default commentRouter;
