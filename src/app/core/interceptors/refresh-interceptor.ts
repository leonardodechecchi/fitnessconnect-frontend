import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  catchError,
  filter,
  finalize,
  switchMap,
  take,
  throwError,
} from 'rxjs';
import { AuthApi } from '../auth/auth-api';
import { AuthStore } from '../auth/auth-store';

export const refreshInterceptor: HttpInterceptorFn = (req, next) => {
  const authApi = inject(AuthApi);
  const authStore = inject(AuthStore);
  const router = inject(Router);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      const isUnauthorized = err.status === 401;
      const isTokenExpired = err.error.code === 'TOKEN_EXPIRED';

      console.log(authStore.isTokenRefreshing$.value);

      if (isUnauthorized && isTokenExpired) {
        /**
         * If we're not refreshing a token, refresh it
         * and retry the original request.
         */
        if (!authStore.isTokenRefreshing$.value) {
          authStore.isTokenRefreshing$.next(true);

          return authApi.refreshToken().pipe(
            switchMap(() => next(req)),
            catchError((err) => {
              router.navigate(['/login']);
              return throwError(() => err);
            }),
            finalize(() => authStore.isTokenRefreshing$.next(false)),
          );
        }

        /**
         * If we're already refreshing a token, wait
         * until we get the new one and perform the
         * request with the new Access Token.
         */
        return authStore.isTokenRefreshing$.pipe(
          filter((is) => !is),
          take(1),
          switchMap(() => next(req)),
        );
      }

      return throwError(() => err);
    }),
  );
};
