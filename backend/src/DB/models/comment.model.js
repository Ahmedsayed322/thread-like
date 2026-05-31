import mongoose, { Schema } from 'mongoose';

const schema = new Schema(
  {
    postId: {
      type: Schema.Types.ObjectId,
      ref: 'post',
      required: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: 'user',
      required: true,
    },
    content: {
      type: String,
      required: true,
      minlength: 10,
    },
  },
  { timestamps: true },
);

const Comment = mongoose.model('comment', schema);

export default Comment;
