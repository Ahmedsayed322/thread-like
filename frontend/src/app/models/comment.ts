export interface IComment {
  _id: string;
  postId: string;
  user: User | null;
  content: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

interface User {
  _id: string;
  username: string;
  profile: Profile;
}

interface Profile {
  secureUrl: string;
}
export interface ICreateComment {
  message: string;
  comment: IComment;
}
export interface ICommentApi {
  message: string;
  comments: IComment[];
}
