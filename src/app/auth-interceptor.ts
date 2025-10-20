import { inject } from '@angular/core';
import {
  HttpInterceptorFn,
  HttpRequest,
  HttpHandlerFn,
  HttpEvent,
  HttpErrorResponse,
  HttpClient,
} from '@angular/common/http';
import { Observable, catchError, switchMap, throwError, of } from 'rxjs';

export const AuthInterceptor: HttpInterceptorFn = (
  req: HttpRequest<any>,
  next: HttpHandlerFn
): Observable<HttpEvent<any>> => {
  const token = localStorage.getItem('token');
  const refresh = localStorage.getItem('refresh');

  const authReq = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  const http = inject(HttpClient);

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && refresh && !req.url.includes('/token/refresh/')) {
        return http.post('/api/token/refresh/', { refresh }).pipe(
          switchMap((res: any) => {
            localStorage.setItem('token', res.access);
            const retryReq = req.clone({
              setHeaders: { Authorization: `Bearer ${res.access}` },
            });
            return next(retryReq);
          }),
          catchError((refreshError) => {
            console.error('Refresh token expirado ou inválido.', refreshError);
            localStorage.clear();
            window.location.href = '/login';
            return throwError(() => refreshError);
          })
        );
      }

      return throwError(() => error);
    })
  );
};
