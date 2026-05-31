import express from 'express';
import { envVars } from './config/config.service.js';
import postRouter from './modules/posts/post.controller.js';
import connectDb from './DB/db.connection.js';
import { GlobalErrorHandler } from './middlewares/GlobalErrors.Handler.js';
import cookieParser from 'cookie-parser';
import authRouter from './modules/auth/auth.controller.js';
import cors from 'cors';
import { ApiError } from './utils/Error/ApiError.handler.js';
import POST from './DB/models/post.model.js';
import compression from 'compression';
import commentRouter from './modules/comment/comment.controller.js';
const bootstrap = async () => {
  const app = express();

  await connectDb();
  const port = envVars.port;
  const whiteList = ['http://localhost:4200', 'http://localhost:51722'];

  const originConfig = {
    origin: (origin, cb) => {
      if (!origin || whiteList.includes(origin)) {
        return cb(null, true); 
      }
      return cb(new ApiError('origin block', 403), false);
    },
    credentials: true,
  };
  //
  app.use(compression({ threshold: 1024 }), cors(originConfig));
  app.use(express.json());
  app.use(cookieParser());
  app.use('/api/auth', authRouter);
  app.use('/api/posts', postRouter);
   app.use('/api/comments', commentRouter);
  app.use(GlobalErrorHandler);
  app.listen(port, () => console.log(`listening on http://localhost:${port}`));
};
export default bootstrap;
//  const posts = [
//     {
//       content: 'Enjoying a beautiful day at the beach with amazing vibes.',
//       user: '69d2216518bd653ca8d013a4',
//       image: {
//         secureUrl:
//           'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
//         publicId: 'post_beach',
//       },
//       likes: 25,
//       commentCount: 4,
//     },
//     {
//       content: 'Morning coffee is the best way to start the day right.',
//       user: '69d3c8883b76bbb2bd697309',
//       image: {
//         secureUrl:
//           'https://images.unsplash.com/photo-1509042239860-f550ce710b93',
//         publicId: 'post_coffee',
//       },
//       likes: 18,
//       commentCount: 2,
//     },
//     {
//       content:
//         'Late night coding sessions hit different when everything works.',
//       user: '69d3c8883b76bbb2bd697309',
//       likes: 40,
//       commentCount: 6,
//     },
//     {
//       content: 'Exploring new places and creating unforgettable memories.',
//       user: '69d3f092f2569b54fcbc31a2',
//       image: {
//         secureUrl:
//           'https://images.unsplash.com/photo-1501785888041-af3ef285b470',
//         publicId: 'post_travel',
//       },
//       likes: 33,
//       commentCount: 5,
//     },
//     {
//       content: 'Sometimes you just need a break and enjoy some quiet time.',
//       user: '69d3f092f2569b54fcbc31a2',
//       likes: 9,
//       commentCount: 1,
//     },
//     {
//       content: 'Gym session done, feeling ',
//       user: '69e4e953f2c8cbbe94cb22a0',
//       image: {
//         secureUrl: 'https://images.unsplash.com/photo-1558611848-73f7eb4001a1',
//         publicId: 'post_gym',
//       },
//       likes: 27,
//       commentCount: 3,
//     },
//   ];

// await POST.insertMany(posts);
