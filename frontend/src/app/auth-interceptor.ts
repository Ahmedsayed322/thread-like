import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
// import { TokenService } from './services/token-service';
import { inject } from '@angular/core';
import { catchError, EMPTY, switchMap, take, throwError } from 'rxjs';
import { AuthApi } from './services/AuthApi';
import { AUTHSTORE } from './store/auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthApi);
  const auth = inject(AUTHSTORE);
  const token = auth.token();

  const newReq = token
    ? req.clone({
        setHeaders: { authorization: `Bearer ${token}` },
        withCredentials: true,
      })
    : req;
  return next(newReq).pipe(
    catchError((e: HttpErrorResponse) => {
      const isExpired =
        e.status === 401 &&
        (e.error.message === 'Token has expired' || e.error.message === 'missing access Token');
      const isRetry = req.headers.has('X-Retry');
      const isRefreshEndpoint = req.url.includes('/refresh-token');
      if (isExpired && !isRetry && !isRefreshEndpoint) {
        return authService.refreshToken().pipe(
          take(1),
          switchMap(({ accessToken }) => {
            auth.saveToken(accessToken!);
            const retryReq = req.clone({
              setHeaders: {
                authorization: `Bearer ${accessToken}`,
                'X-Retry': 'true',
              },
              withCredentials: true,
            });
            return next(retryReq);
          }),
          catchError(() => {
            auth.reset();
            return EMPTY;
          }),
        );
      }

      return throwError(() => e);
    }),
  );
};
