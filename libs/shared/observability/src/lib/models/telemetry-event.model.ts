export interface TelemetryEvent {
  type: 'error' | 'metric';
  name: string;
  timestamp: string;
  payload: Record<string, unknown>;
}
