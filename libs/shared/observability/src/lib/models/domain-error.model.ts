export interface DomainError {
  code: string;
  message: string;
  status?: number;
  timestamp: string;
  context?: Record<string, unknown>;
}
