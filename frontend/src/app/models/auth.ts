export interface login {
  email: string;
  password: string;
}
export interface ApiRes {
  message: string;
  accessToken?: string;
  errors?: string;
  user?: user;
}
export interface user {
  _id: string;
  username: string;
  email: string;
  role: 'user' | 'admin';
  profile: {
    secureUrl: string;
  };
  gender: 'male' | 'female';
  createdAt: Date;
  updatedAt: Date;
}
export interface signup {
  email: string;
  username: string;
  password: string;
  cPassword: string;
  gender: 'male' | 'female';
}

export interface errors {
  error: {
    message: string;
    errors: { path: string; message: string }[];
  };
}
export interface newuserdata {
  username?: string | null;
  password?: string | null;
  newPassword?: string | null;
  cPassword?: string | null;
}
