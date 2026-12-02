import { InjectionToken } from '@angular/core';
import { TelemetryEvent } from '../models/telemetry-event.model';

export interface TelemetrySink {
  track(event: TelemetryEvent): void;
}

export const TELEMETRY_SINK = new InjectionToken<TelemetrySink>(
  'TELEMETRY_SINK',
);
