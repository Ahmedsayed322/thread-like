import { inject, PLATFORM_ID } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';

import { MatDialog } from '@angular/material/dialog';
import { UploadPicture } from '../pages/settings/profile-image/upload-picture/upload-picture';
import { isPlatformBrowser } from '@angular/common';
import { ShowImageDialog } from '../components/post/show-image-dialog/show-image-dialog';
import { Comments } from '../components/post/comments/comments';
import { AUTHSTORE } from './auth';
import { POSTSTORE } from './post';

interface appState {
  currentMode: string;
  showSideBar: boolean;
  waitingUser: boolean;
  auth: {
    showPassword: boolean;
  };
}
const initialState: appState = {
  currentMode: 'dark',
  showSideBar: false,
  waitingUser: true,
  auth: {
    showPassword: false,
  },
};
export const APPSTORE = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store, matDialog = inject(MatDialog), postStore = inject(POSTSTORE), authStore = inject(AUTHSTORE)) => ({
    togglePasswordVisibility: () => {
      patchState(store, (state) => ({
        auth: {
          ...state.auth,
          showPassword: !state.auth.showPassword,
        },
      }));
    },
    toggleMode: () => {
      const next = store.currentMode() === 'light' ? 'dark' : 'light';
      patchState(store, {
        currentMode: next,
      });
      localStorage.setItem('mode', next);
    },
    toggleSideBar: () => {
      patchState(store, (state) => ({
        showSideBar: !state.showSideBar,
      }));
    },
    openUploadPhoto: () => {
      matDialog.open(UploadPicture, {
        disableClose: false,
        scrollStrategy: undefined,
      });
    },
    showImage: (data: string) => {
      matDialog.open(ShowImageDialog, {
        disableClose: false,
        width: 'auto',
        maxWidth: '92vw',
        maxHeight: '92vh',
        enterAnimationDuration: '0ms',
        exitAnimationDuration: '0ms',
        data: data,
        panelClass: 'image-dialog',
      });
    },
    setWaitingUser: (waiting: boolean) => {
      patchState(store, { waitingUser: waiting });
    },
    openComment: (postId: string) => {
      matDialog.open(Comments, {
        disableClose: false,
        width: 'min(680px, 92vw)',
        enterAnimationDuration: '0ms',
        exitAnimationDuration: '0ms',
        maxWidth: '100vw',
        maxHeight: '85vh',
        data: postId,
      });
    },
    isLiked: (postId: string) => {
      const post = postStore.posts().find((p) => p._id === postId);
      if (!post) return false;
      const userId = authStore.user()?._id;
      return post.likes.includes(userId || '');
    },
  })),
  withHooks({
    onInit(store, platformId = inject(PLATFORM_ID)) {
      if (isPlatformBrowser(platformId)) {
        const mode = localStorage.getItem('mode');
        if (mode) patchState(store, { currentMode: mode });
      }
    },
  }),
);
