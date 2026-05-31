import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter, withComponentInputBinding, withViewTransitions } from '@angular/router';
import { catchError, finalize, tap, take, EMPTY } from 'rxjs';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './auth-interceptor';
import { provideHotToastConfig } from '@ngxpert/hot-toast';
import { AuthApi } from './services/AuthApi';
import { AUTHSTORE } from './store/auth';
import { APPSTORE } from './store/app';
import { provideTimeago, TimeagoClock } from 'ngx-timeago';
import { CustomClock } from './services/customeClock';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideHotToastConfig({
      position: 'top-right',
      duration: 3000,
      style: {
        borderRadius: '12px',
      },
    }),

    provideRouter(routes, withComponentInputBinding(), withViewTransitions()),
    provideTimeago(),
    { provide: TimeagoClock, useClass: CustomClock },

    provideAppInitializer(() => {
      const authService = inject(AuthApi);
      const auth = inject(AUTHSTORE);
      const app = inject(APPSTORE);
      return authService.getAuthDataApi().pipe(
        take(1),
        tap((res) => {
          if (res.user) auth.fetchUser(res.user);
        }),
        catchError(() => EMPTY),
        finalize(() => app.setWaitingUser(false)),
      );
    }),
  ],
};
