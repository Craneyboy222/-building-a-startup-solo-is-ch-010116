/* Authentication types */

/**
 * Represents the payload for user login.
 */
export interface LoginPayload {
  email: string;
  password: string;
}

/**
 * Represents the response from the login endpoint.
 */
export interface LoginResponse {
  token: string;
  user: User;
}

/**
 * Represents the payload for user registration.
 */
export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}