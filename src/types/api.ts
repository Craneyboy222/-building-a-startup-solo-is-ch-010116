/* API types */

/**
 * Represents a generic API response.
 */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

/**
 * Represents the API endpoint method types.
 */
export type ApiMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';