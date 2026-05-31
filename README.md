# Thread-like / Task Management

A full-stack web application with an Angular frontend and a Node.js + Express backend.
The app supports user authentication, post management, comments, image uploads for users and posts, and token/session handling with Redis.

## Components

### Backend

- Node.js + Express 5
- MongoDB with Mongoose
- JWT authentication
- Redis via Upstash for revoked token handling
- Cloudinary for image uploads
- Simple MVC-style structure with models, services, and controllers
- Centralized error handling

### Frontend

- Angular 21
- Standalone Angular components
- Angular Router
- NgRx Signals + reactive services
- Angular Material
- Tailwind CSS
- UI for managing posts, comments, and user profile

## Key Features

- User signup and login
- Update user data and profile photo
- Post image uploads
- Create, update, and delete posts
- Add, edit, and delete comments
- Like posts
- Protected routes for authenticated users
- Revoked token storage in Redis to prevent reuse
- CORS support between frontend and backend

## Project Structure

- `backend/`
  - `src/app.bootstrap.js` backend entry point
  - `src/config/` environment configuration
  - `src/DB/` MongoDB and Redis connections
  - `src/modules/` `auth`, `posts`, `comment` modules
  - `src/middlewares/` auth and error handling
  - `src/utils/` Cloudinary, Redis helpers, and API error utilities

- `frontend/`
  - `src/app/` Angular application
  - `src/app/pages/` pages for `auth`, `home`, `settings`, `not-found`
  - `src/app/components/` reusable UI components
  - `src/app/services/` API service calls
  - `src/app/store/` state management
  - `src/app/environments/environment.ts` environment settings

## Requirements

- Node.js 18+ (recommended LTS)
- npm 10+
- MongoDB (Atlas or local)
- Cloudinary account
- Upstash Redis account or other supported Redis provider

## Environment Setup

Create or update `backend/src/config/.env` with the following values:

```env
PORT=3000
DB_URI=mongodb+srv://<username>:<password>@cluster.example.mongodb.net/myDatabase
NODE_ENV=development
JWT_SECRET_ACCESS=yourAccessSecret
JWT_SECRET_REFRESH=yourRefreshSecret
CLOUDINARY_CLOUD_NAME=yourCloudName
CLOUDINARY_API_KEY=yourCloudinaryApiKey
CLOUDINARY_API_SECRET=yourCloudinaryApiSecret
UPSTASH_REDIS_REST_URL=yourUpstashRedisUrl
UPSTASH_REDIS_REST_TOKEN=yourUpstashRedisToken
```

> Note: Do not commit `.env` to source control.

## Running the Project

### Backend

```bash
cd backend
npm install
npm run start:dev
```

### Frontend

```bash
cd frontend
npm install
npm run start
```

Then open your browser at:

- Frontend: `http://localhost:4200`
- Backend: `http://localhost:3000`

## Useful Commands

- `npm run start:dev` in `backend/` to run the server in development mode
- `npm run start` in `frontend/` to run the Angular app
- `npm run build` in `frontend/` to build production assets

## API Reference

### Main Endpoints

- `POST /api/auth/signup` Create a new user
- `POST /api/auth/login` Login
- `GET /api/auth/getData` Get current user data (protected)
- `DELETE /api/auth/logout` Logout
- `PATCH /api/auth/edit` Update user data
- `POST /api/auth/refresh-token` Refresh access token

- `POST /api/posts` Create a new post
- `PATCH /api/posts/:postId` Update a post
- `GET /api/posts` Get all posts
- `GET /api/posts/myPosts` Get current user's posts
- `DELETE /api/posts/:postId` Delete a post
- `DELETE /api/posts/all/:postId` Permanently delete a post

- `POST /api/comments/:postId` Add a comment
- `GET /api/comments/:postId` Get comments for a post
- `DELETE /api/comments/:commentId` Delete a comment
- `PUT /api/comments/:commentId` Edit a comment

## Notes

- The backend allows only the origins `http://localhost:4200` and `http://localhost:51722`
- The frontend uses `environment.host` set to `http://localhost:3000/`
- You can adjust CORS settings or host URLs as needed

## Suggested Improvements

- Add unit tests and end-to-end tests
- Support production deployment with secure secret management
- Add OAuth login support
- Improve frontend user experience

---

If you want, I can also add Postman or Swagger API documentation.
