import { ErrorHandler, Injectable, inject } from '@angular/core';
import { TELEMETRY_SINK } from '../tokens/telemetry.token';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  private readonly telemetry = inject(TELEMETRY_SINK, { optional: true });

  handleError(error: unknown): void {
    this.telemetry?.track({
      type: 'error',
      name: 'unhandled_runtime_error',
      timestamp: new Date().toISOString(),
      payload: {
        error:
          error instanceof Error
            ? { name: error.name, message: error.message, stack: error.stack }
            : error,
      },
    });
  }
}
