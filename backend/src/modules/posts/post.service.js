import POST from '../../DB/models/post.model.js';
import cloud from '../../utils/cloudinary/cloudinary.js';
import { ApiError } from '../../utils/Error/ApiError.handler.js';

export const createPost = async ({ user, body, file }) => {
  const { content } = body;
  let secureUrl = undefined;
  let publicId = undefined;
  if (file) {
    const res = await cloud.uploader.upload(file.path, {
      folder: 'posts',
      transformation: [
        { width: 800, crop: 'limit' },
        { quality: 'auto' },
        { fetch_format: 'auto' },
      ],
    });
    secureUrl = res.secure_url;
    publicId = res.public_id;
  }
  let post = await POST.create({
    content,
    user: user._id,
    image: file
      ? {
          secureUrl,
          publicId,
        }
      : undefined,
  });
  post = await post.populate('user', '_id username email profile.secureUrl');
  return { post };
};
export const triggerLike = async (user, postId) => {
  const post = await POST.findById(postId);
  if (!post) {
    throw new ApiError('Post not found', 404);
  }
  const isLiked = post.likes.some(
    (like) => like.toString() === user._id.toString(),
  );
  if (isLiked) {
    post.likes = post.likes.filter(
      (like) => like.toString() !== user._id.toString(),
    );
  } else {
    post.likes.push(user._id);
  }
  await post.save();
};
export const getAllPosts = async ({ page = 1, limit = 10 }) => {
  page = Number(page);
  limit = Number(limit);
  const skip = (page - 1) * limit;
  const posts = await POST.find({})
    .populate('user', '_id username email profile.secureUrl ')

    .sort({ createdAt: -1 });
  const total = await POST.countDocuments();
  return {
    posts,
  };
};

export const getPosts = async (user, { page = 1, limit = 10 }) => {
  page = Number(page);
  limit = Number(limit);
  const skip = (page - 1) * limit;
  const posts = await POST.find({ user: user._id })
    .sort({ createdAt: -1 })

    .populate('user', '_id username email profile.secureUrl');
  const total = await POST.countDocuments({ user: user._id });
  return {
    posts,
  };
};
export const deletePost = async (user, id) => {
  const post = await POST.findById(id);

  if (!post) {
    throw new ApiError('Post not found', 404);
  }

  if (post.image && post.image.publicId) {
    await cloud.uploader.destroy(post.image.publicId);
  }
  if (post.user.toString() !== user._id.toString()) {
    throw new ApiError("you don't have access to delete others posts", 403);
  }

  await post.deleteOne();

  return;
};
export const deletePostByAdmin = async (id) => {
  const post = await POST.findById(id);
  if (!post) {
    throw new ApiError('Post not found', 404);
  }
  await post.deleteOne();
};
//{
//     id: '4',
//     user: {
//       username: 'lina.ux',
//       profile: { secureUrl: 'https://i.pravatar.cc/150?img=25' },
//     },
//     content:
//       'Tailwind v4 is a game changer. CSS-first config, faster builds, and the new @theme directive makes design tokens feel native.',
//     image: 'https://picsum.photos/seed/tailwind/600/300',
//     likesCount: 89,
//     commentsCount: 22,
//     createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
//   }
