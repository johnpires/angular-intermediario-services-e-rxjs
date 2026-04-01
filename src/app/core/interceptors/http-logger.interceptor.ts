import {
  HttpInterceptorFn,
  HttpRequest,
  HttpHandlerFn,
  HttpEvent,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';

/**
 * httpLoggerInterceptor — intercepta todas as requisições HTTP para log e
 * tratamento centralizado de erros.
 *
 * Com Angular 17+ usamos a forma funcional (HttpInterceptorFn) ao invés
 * da interface HttpInterceptor com classe.
 */
export const httpLoggerInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
  const started = Date.now();

  console.group(`[HTTP] ${req.method} ${req.url}`);
  console.log('Headers:', req.headers.keys());
  console.log('Body:', req.body);
  console.groupEnd();

  return next(req).pipe(
    tap(event => {
      const elapsed = Date.now() - started;
      console.log(`[HTTP] ✅ ${req.method} ${req.url} — ${elapsed}ms`);
    }),
    catchError((error: HttpErrorResponse) => {
      const elapsed = Date.now() - started;
      console.error(
        `[HTTP] ❌ ${req.method} ${req.url} — ${elapsed}ms — Status: ${error.status}`
      );
      return throwError(() => error);
    })
  );
};
