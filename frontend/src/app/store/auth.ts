import { computed, inject } from '@angular/core';
import { ApiRes, errors, newuserdata, signup, user } from '../models/auth';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';

import { login } from '../models/auth';
import { AuthApi } from '../services/AuthApi';
import { catchError, exhaustMap, finalize, map, Observable, take, tap, throwError } from 'rxjs';

import { MatDialog } from '@angular/material/dialog';

interface AuthState {
  user: user | null;
  token: string | null;
  loading: boolean;
  signupError: string | null;
  isUploading: boolean;
}
const initialState: AuthState = {
  token: null,
  user: null,
  loading: false,
  signupError: null,
  isUploading: false,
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

export const AUTHSTORE = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed((store) => ({
    isLoggedIn: computed(() => !!store.token()),
  })),
  withMethods((store, authService = inject(AuthApi)) => ({
    _setUser: (user: user) => patchState(store, { user }),
    _endLoading: () => patchState(store, { loading: false }),
    _setLoading: () => patchState(store, { loading: true }),
    _reset: () => patchState(store, { ...initialState, loading: false }),
    _handleAuthResponse: (source: Observable<ApiRes>, message: string) => {
      return source.pipe(
        take(1),
        tap(({ accessToken }) => patchState(store, { token: accessToken })),
        exhaustMap(() =>
          authService.getAuthDataApi().pipe(
            tap(({ user }) => {
              patchState(store, { user });
            }),
            map((res) => ({ ...res, message })),
          ),
        ),
        catchError(handleError),
        finalize(() => patchState(store, { loading: false })),
      );
    },
  })),
  withMethods((store, authService = inject(AuthApi), dialog = inject(MatDialog)) => ({
    login: (data: login) => {
      store._setLoading();
      return store._handleAuthResponse(authService.loginApi(data), 'user logged in');
    },
    signup: (data: signup) => {
      store._setLoading();
      return store._handleAuthResponse(authService.signupApi(data), 'user created');
    },
    uploadPic: (data: { file: FormData; dialogId: string }) => {
      patchState(store, { isUploading: true });
      return authService.uploadProfilePicApi(data.file).pipe(
        tap(() => {
          const toBeClosed = dialog.getDialogById(data.dialogId);
          toBeClosed?.close();
        }),
        catchError(handleError),
        finalize(() => patchState(store, { isUploading: false })),
      );
    },
    fetchUser: (user: user) => {
      patchState(store, { user, loading: false });
    },
    saveToken: (token: string) => {
      patchState(store, { token: token });
    },
    logout: (all: boolean) => {
      return authService.logout(all).pipe(
        take(1),
        tap(() => {
          store._reset();
        }),
        catchError((e) => {
          return handleError(e);
        }),
      );
    },
    reset: () => {
      store._reset();
    },
    updateData: (body: newuserdata) => {
      return authService.updateData(body).pipe(take(1), catchError(handleError));
    },
  })),
);
