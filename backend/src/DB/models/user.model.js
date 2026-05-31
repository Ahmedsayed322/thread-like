import JWT from 'jsonwebtoken';
import mongoose, { Schema } from 'mongoose';
import { envVars } from '../../config/config.service.js';
import bcrypt from 'bcrypt';

const schema = new Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 20,
    },
    profile: {
      publicId: String,
      secureUrl: String,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false,
    },

    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    avatar: {
      type: String,
    },
    gender: {
      type: String,
      enum: ['male', 'female'],
      required: true,
    },
    loggedOut: {
      type: Date,
    },
  },

  {
    timestamps: true,
    strictQuery: true,
    toJSON: true,
    toObject: true,
  },
);

schema.statics.hashPassword = async function (val) {
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(val, salt);
  return hashedPassword;
};
schema.methods.compareHashing = async function (val, encrypted) {

  const isMatched = await bcrypt.compare(val, encrypted);
  return isMatched;
};
schema.methods.generateToken = function (type = 'access', jti) {
  const { JWT_SECRET_ACCESS, JWT_SECRET_REFRESH } = envVars;
  const token = JWT.sign(
    { _id: this._id, email: this.email, role: this.role },
    type === 'access' ? JWT_SECRET_ACCESS : JWT_SECRET_REFRESH,
    {
      expiresIn: type === 'access' ? '15m' : '7d',
      jwtid: jti,
    },
  );
  return token;
};

const USER = mongoose.model('user', schema);

export default USER;
