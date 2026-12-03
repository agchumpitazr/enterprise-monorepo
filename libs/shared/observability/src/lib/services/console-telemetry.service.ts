import { Injectable } from '@angular/core';
import { TelemetryEvent } from '../models/telemetry-event.model';
import { TelemetrySink } from '../tokens/telemetry.token';

@Injectable()
export class ConsoleTelemetryService implements TelemetrySink {
  track(event: TelemetryEvent): void {
    if (event.type === 'error') {
      console.error('[Observability:Error]', event);
    } else {
      console.info('[Observability:Metric]', event);
    }
  }
}
