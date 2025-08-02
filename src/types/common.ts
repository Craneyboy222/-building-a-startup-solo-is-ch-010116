/* Common types */

/**
 * Represents a paginated response.
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

/**
 * Represents a date range.
 */
export interface DateRange {
  start: Date;
  end: Date;
}