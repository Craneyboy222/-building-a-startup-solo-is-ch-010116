/* Error types */

/**
 * Represents a generic application error.
 */
export interface AppError {
  code: string;
  message: string;
}

/**
 * Represents an error from an external API.
 */
export interface ApiError extends AppError {
  endpoint: string;
  method: ApiMethod;
}