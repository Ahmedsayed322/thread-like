interface IUserProfile {
  secureUrl: string;
}

interface IUser {
  _id: string;
  profile: IUserProfile;
  username: string;
  email: string;
}

interface IImage {
  secureUrl: string;
  publicId: string;
}

export interface IPost {
  _id: string;
  content: string;
  user: IUser;
  image?: IImage;
  likes: string[];
  commentCount: number;
  __v: number;
  createdAt: string;
  updatedAt: string;
}
export interface postRes {
  message: string;
  posts: IPost[];
  total: number;
  page: number;
  pages: number;
}
