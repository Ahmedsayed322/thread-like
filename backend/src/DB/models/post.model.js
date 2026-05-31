import mongoose, { Schema } from 'mongoose';

const postSchema = new Schema(
  {
    content: {
      type: String,
      minlength: 10,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: 'user',
      required: true,
    },
    image: {
      secureUrl: String,
      publicId: String,
    },
    likes: [
      {
        type: Schema.Types.ObjectId,
        ref: 'user',
      },
    ],
    commentCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

const POST = mongoose.model('post', postSchema);

export default POST;
// {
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
