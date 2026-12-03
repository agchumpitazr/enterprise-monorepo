import { provideHttpClient, withInterceptors } from '@angular/common/http';
import {
  EnvironmentProviders,
  ErrorHandler,
  Provider,
  Type,
  makeEnvironmentProviders,
} from '@angular/core';
import { GlobalErrorHandler } from '../handlers/global-error.handler';
import { httpObservabilityInterceptor } from '../interceptors/http-observability.interceptor';
import { ConsoleTelemetryService } from '../services/console-telemetry.service';
import { TELEMETRY_SINK, TelemetrySink } from '../tokens/telemetry.token';

export interface ObservabilityOptions {
  telemetrySink?: Type<TelemetrySink>;
  enableHttpInterceptor?: boolean;
}

export function provideObservability(
  options: ObservabilityOptions = {},
): EnvironmentProviders {
  const sinkClass = options.telemetrySink ?? ConsoleTelemetryService;
  const providers: (Provider | EnvironmentProviders)[] = [
    sinkClass,
    {
      provide: TELEMETRY_SINK,
      useExisting: sinkClass,
    },
    {
      provide: ErrorHandler,
      useClass: GlobalErrorHandler,
    },
  ];

  if (options.enableHttpInterceptor !== false) {
    providers.push(
      provideHttpClient(withInterceptors([httpObservabilityInterceptor])),
    );
  }

  return makeEnvironmentProviders(providers);
}
