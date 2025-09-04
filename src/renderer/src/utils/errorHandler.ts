/**
 * Custom error class for application-specific errors
 */
export class AppError extends Error {
  constructor(
    message: string,
    public code?: string,
    public details?: Record<string, any>
  ) {
    super(message);
    this.name = 'AppError';
  }
}

/**
 * Custom error class for validation errors
 */
export class ValidationError extends AppError {
  constructor(
    message: string,
    public field?: string,
    public value?: any
  ) {
    super(message, 'VALIDATION_ERROR');
    this.name = 'ValidationError';
  }
}

/**
 * Handles errors in a consistent way across the application
 */
export function handleGlobalError(error: Error, context?: string): void {
  console.error(`[App Error] ${context || 'Unknown context'}:`, error);

  // In a real application, you might want to:
  // - Send error to a logging service
  // - Show user-friendly error message
  // - Report to error tracking service (e.g., Sentry)
}

/**
 * Handles API errors
 */
export function handleApiError(error: any, context?: string): AppError {
  let appError: AppError;

  if (error instanceof AppError) {
    appError = error;
  } else if (error instanceof Error) {
    appError = new AppError(error.message, 'API_ERROR');
  } else {
    appError = new AppError(String(error), 'UNKNOWN_ERROR');
  }

  handleGlobalError(appError, context);
  return appError;
}

/**
 * Creates a validation error
 */
export function createValidationError(
  message: string,
  field?: string,
  value?: any
): ValidationError {
  return new ValidationError(message, field, value);
}

/**
 * Handles validation errors
 */
export function handleValidationError(error: ValidationError): void {
  console.warn(`[Validation Error] ${error.field || 'Field'}: ${error.message}`);
  // In a real application, you might want to:
  // - Show validation error in UI
  // - Focus on the invalid field
}
