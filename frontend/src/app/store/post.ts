import { catchError, finalize, map, pipe, switchMap, tap, throwError } from 'rxjs';
import { errors } from '../models/auth';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { IPost } from '../models/post';
import { inject } from '@angular/core';
import { PostApi } from '../services/postApi';
import { CommentApi } from '../services/commentApi';
import { IComment } from '../models/comment';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { AUTHSTORE } from './auth';

interface postState {
  posts: IPost[];
  loading: boolean;
  selectedPostComments: IComment[];
  pages: number;
  total: number;
  page: number;
  commentsLoading: boolean;
}

const initialState: postState = {
  posts: [],
  selectedPostComments: [],
  pages: 0,
  total: 0,
  page: 0,
  loading: true,
  commentsLoading: false,
};

function formatError(error: errors): string {
  console.log(error);
  
  if (error?.error?.message === 'Validation Error') {
    return error.error.errors?.[0]?.message;
  }
  return error?.error?.message || 'Unexpected error';
}

const handleError = (e: errors) => {
  const message = formatError(e);
  return throwError(() => message);
};

export const POSTSTORE = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store) => ({
    _setLoading: () => patchState(store, { loading: true }),
    _endLoading: () => patchState(store, { loading: false }),
    _setCommentsLoading: () => patchState(store, { commentsLoading: true }),
    _endCommentsLoading: () => patchState(store, { commentsLoading: false }),
    _setPosts: (posts: IPost[]) => patchState(store, { posts }),
    _setPage: (page: number) => patchState(store, { page }),
    _setPages: (pages: number) => patchState(store, { pages }),
    _setTotal: (total: number) => patchState(store, { total }),
    _setSelectedPostComments: (comments: IComment[]) =>
      patchState(store, { selectedPostComments: comments }),
  })),

  withMethods(
    (
      store,
      postApi = inject(PostApi),
      commentApi = inject(CommentApi),
      authStore = inject(AUTHSTORE),
    ) => ({
      createPost: (data: FormData) => {
        return postApi.createPostApi(data).pipe(
          catchError(handleError),
          map((res) => {
            patchState(store, (state) => ({
              posts: [{ ...res.post }, ...state.posts],
            }));
            return { ...res, message: 'post Created' };
          }),
        );
      },
      getAllPosts: rxMethod<void>(
        pipe(
          tap(() => store._setLoading()),
          switchMap(() =>
            postApi.getAllPostsApi().pipe(
              tap((res) => {
                store._setPosts(res.posts);
                store._setPages(res.pages);
                store._setPage(res.page);
                store._setTotal(res.total);
              }),
              catchError(handleError),
              finalize(() => store._endLoading()),
            ),
          ),
        ),
      ),
      getPostComment: rxMethod<string>(
        pipe(
          tap(() => store._setCommentsLoading()),
          switchMap((postId) =>
            commentApi.getComments(postId).pipe(
              tap((res) => {
                store._setSelectedPostComments(res.comments);
              }),
              catchError(handleError),
              finalize(() => store._endCommentsLoading()),
            ),
          ),
        ),
      ),
      createComment: (postId: string, content: string) => {
        return commentApi.createComment(postId, content).pipe(
          catchError(handleError),
          tap((res) => {
            patchState(store, (state) => ({
              selectedPostComments: [res.comment, ...state.selectedPostComments],
              posts: state.posts.map((p) =>
                p._id === postId ? { ...p, commentCount: p.commentCount + 1 } : p,
              ),
            }));
          }),
        );
      },
      deleteComment: rxMethod<string>(
        pipe(
          switchMap((commentId) =>
            commentApi.deleteComment(commentId).pipe(
              catchError(handleError),
              tap(() => {
                patchState(store, (state) => ({
                  selectedPostComments: state.selectedPostComments.filter(
                    (c) => c._id !== commentId,
                  ),
                }));
              }),
            ),
          ),
        ),
      ),
      editComment: rxMethod<{ commentId: string; content: string }>(
        pipe(
          switchMap(({ commentId, content }) =>
            commentApi.editComment(commentId, content).pipe(
              catchError(handleError),
              tap(() => {
                patchState(store, (state) => ({
                  selectedPostComments: state.selectedPostComments.map((c) =>
                    c._id === commentId ? { ...c, content } : c,
                  ),
                }));
              }),
            ),
          ),
        ),
      ),
      deletePost: rxMethod<string>(
        pipe(
          switchMap((postId) =>
            postApi.deletePostApi(postId).pipe(
              catchError(handleError),
              tap(() => {
                patchState(store, (state) => ({
                  posts: state.posts.filter((p) => p._id !== postId),
                }));
              }),
            ),
          ),
        ),
      ),
      likePost: rxMethod<string>(
        pipe(
          switchMap((postId) => {
            console.log('trigger like');

            return postApi.likePostApi(postId).pipe(
              catchError((e) => {
                console.log(e);
                return handleError(e);
              }),
              tap(() => {
                patchState(store, (state) => ({
                  posts: state.posts.map((p) =>
                    p._id === postId
                      ? {
                          ...p,
                          likes: p.likes.includes(authStore.user()?._id || '')
                            ? p.likes.filter((id) => id !== authStore.user()?._id)
                            : [...p.likes, authStore.user()?._id || ''],
                        }
                      : p,
                  ),
                }));
              }),
            );
          }),
        ),
      ),
    }),
  ),
);
