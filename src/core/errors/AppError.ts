export type ErrorCode = 
  | 'UNKNOWN_ERROR'
  | 'VALIDATION_ERROR'
  | 'OCR_FAILURE'
  | 'PARSING_FAILURE'
  | 'NETWORK_FAILURE'
  | 'SYNC_FAILURE'
  | 'AUTH_ERROR'
  | 'STORAGE_ERROR'
  | 'PERMISSION_DENIED';

export class AppError extends Error {
  public readonly code: ErrorCode;
  public readonly statusCode: number;
  public readonly cause?: unknown;

  constructor(message: string, code: ErrorCode = 'UNKNOWN_ERROR', statusCode: number = 500, cause?: unknown) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.statusCode = statusCode;
    this.cause = cause;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class ValidationError extends AppError {
  constructor(message: string, cause?: unknown) {
    super(message, 'VALIDATION_ERROR', 400, cause);
  }
}

export class OCRFailureError extends AppError {
  constructor(message: string, cause?: unknown) {
    super(message, 'OCR_FAILURE', 500, cause);
  }
}

export class NetworkFailureError extends AppError {
  constructor(message: string = 'Network connectivity unavailable', cause?: unknown) {
    super(message, 'NETWORK_FAILURE', 503, cause);
  }
}

export class SyncFailureError extends AppError {
  constructor(message: string, cause?: unknown) {
    super(message, 'SYNC_FAILURE', 500, cause);
  }
}
