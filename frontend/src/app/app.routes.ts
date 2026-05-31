import { inject } from '@angular/core';
import { CanMatchFn, Router, Routes } from '@angular/router';
import { AUTHSTORE } from './store/auth';
import { toObservable } from '@angular/core/rxjs-interop';
import { filter, map, take } from 'rxjs';
import { APPSTORE } from './store/app';

const canLogin: CanMatchFn = () => {
  const auth = inject(AUTHSTORE);
  const app = inject(APPSTORE);
  const router = inject(Router);
  return toObservable(app.waitingUser).pipe(
    filter((isLoading) => !isLoading),
    map(() => {
      if (auth.user()) {
        return router.parseUrl('/');
      }
      return true;
    }),
  );
};
const canAccess: CanMatchFn = () => {
  const auth = inject(AUTHSTORE);
  const router = inject(Router);
  const loading = toObservable(auth.loading);
  return loading.pipe(
    filter((isLoading) => !isLoading),
    take(1),
    map(() => {
      if (auth.user()) {
        return true;
      }
      return router.parseUrl('/auth/login');
    }),
  );
};

export const routes: Routes = [
  {
    path: 'auth',
    canMatch: [canLogin],
    loadComponent: () => import('./pages/auth/auth').then((c) => c.Auth),
    children: [
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
      },
      {
        path: 'login',

        loadComponent: () => import('./pages/auth/login/login').then((c) => c.Login),
      },
      {
        path: 'signup',

        loadComponent: () => import('./pages/auth/signup/signup').then((c) => c.Signup),
      },
    ],
  },
  {
    path: '',
    loadComponent: () => import('./layout/content/content').then((c) => c.Content),
    children: [
      {
        path: 'home',
        pathMatch: 'full',
        redirectTo: '',
      },
      {
        path: '',
        loadComponent: () => import('./pages/home/home').then((c) => c.Home),
      },
      {
        path: 'settings',
        canActivate: [canAccess],
        loadComponent: () => import('./pages/settings/settings').then((c) => c.Settings),
      },
      {
        path: '**',
        loadComponent: () => import('./pages/not-found/not-found').then((c) => c.NotFound),
      },
    ],
  },
];
