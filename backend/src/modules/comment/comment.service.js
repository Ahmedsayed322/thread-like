import Comment from '../../DB/models/comment.model.js';
import POST from '../../DB/models/post.model.js';
import { ApiError } from '../../utils/Error/ApiError.handler.js';

export const createComment = async (req) => {
  const { content } = req.body;
  const { postId } = req.params;
  const { user } = req;
  const post = await POST.findById(postId);
  if (!post) {
    throw new ApiError('post does not exist', 404);
  }
  const comment = await Comment.create({
    postId,
    user: user._id,
    content,
  });
  post.commentCount += 1;
  await post.save();
  return await comment.populate({
    path: 'user',
    select: 'username profile.secureUrl _id ',
  });
};
export const getPostComments = async (req) => {
  const page = req.query.page || 1;
  const limit = req.query.limit || 10;
  const skip = (page - 1) * limit;
  const { postId } = req.params;
  const comments = await Comment.find({ postId })
    .populate({
      path: 'user',
      select: 'username profile.secureUrl _id ',
    })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);
  return comments;
};

export const deleteComment = async (req) => {
  const { commentId } = req.params;
  const { user } = req;
  const comment = await Comment.findOneAndDelete({
    _id: commentId,
    user: user._id,
  });
  if (!comment) {
    throw new ApiError('comment does not exist', 404);
  }
};
export const updateComment = async (req) => {
  const { commentId } = req.params;
  const { content } = req.body;
  const { user } = req;
  const comment = await Comment.findOneAndUpdate(
    { _id: commentId, user: user._id },
    { content },
    { new: true },
  );
  if (!comment) {
    throw new ApiError('comment does not exist', 404);
  }
  return comment;
};
