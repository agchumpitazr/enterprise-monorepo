import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, tap, throwError } from 'rxjs';
import { DomainError } from '../models/domain-error.model';
import { TELEMETRY_SINK } from '../tokens/telemetry.token';

export const httpObservabilityInterceptor: HttpInterceptorFn = (req, next) => {
  const telemetry = inject(TELEMETRY_SINK, { optional: true });
  const startedAt = performance.now();

  return next(req).pipe(
    tap(() => {
      telemetry?.track({
        type: 'metric',
        name: 'http_request_completed',
        timestamp: new Date().toISOString(),
        payload: {
          method: req.method,
          url: req.urlWithParams,
          durationMs: Math.round(performance.now() - startedAt),
        },
      });
    }),
    catchError((err: unknown) => {
      const durationMs = Math.round(performance.now() - startedAt);
      const domainError: DomainError =
        err instanceof HttpErrorResponse
          ? {
              code: `HTTP_${err.status || 'UNKNOWN'}`,
              message: err.message,
              status: err.status,
              timestamp: new Date().toISOString(),
              context: {
                method: req.method,
                url: req.urlWithParams,
                durationMs,
              },
            }
          : {
              code: 'HTTP_UNEXPECTED_ERROR',
              message:
                err instanceof Error ? err.message : 'Unexpected HTTP error',
              timestamp: new Date().toISOString(),
              context: {
                method: req.method,
                url: req.urlWithParams,
                durationMs,
              },
            };

      telemetry?.track({
        type: 'error',
        name: 'http_request_failed',
        timestamp: domainError.timestamp,
        payload: {
          ...domainError,
        },
      });

      return throwError(() => err);
    }),
  );
};
