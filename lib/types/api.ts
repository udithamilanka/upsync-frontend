// Base response structure
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  message?: string;
}

// Error structure
export interface ApiError {
  code: string;
  message: string;
}

// User object
export interface User {
  id: number;
  email: string;
  created_at: string;
  updated_at: string;
}

// Auth response
export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  user: User;
}

// Register/Login request
export interface AuthRequest {
  email: string;
  password: string;
}

// Refresh token request
export interface RefreshTokenRequest {
  refresh_token: string;
}

// Logout request
export interface LogoutRequest {
  refresh_token: string;
}

// API response types
export type RegisterResponse = ApiResponse<AuthResponse>;
export type LoginResponse = ApiResponse<AuthResponse>;
export type RefreshResponse = ApiResponse<AuthResponse>;
export type LogoutResponse = ApiResponse<never>;
export type ProfileResponse = ApiResponse<User>;

// Error codes enum
export enum ErrorCode {
  INVALID_CREDENTIALS = 'INVALID_CREDENTIALS',
  UNAUTHORIZED = 'UNAUTHORIZED',
  USER_EXISTS = 'USER_EXISTS',
  INVALID_TOKEN = 'INVALID_TOKEN',
  USER_NOT_FOUND = 'USER_NOT_FOUND',
  INVALID_INPUT = 'INVALID_INPUT',
  INTERNAL_SERVER_ERROR = 'INTERNAL_SERVER_ERROR',
  TOKEN_REVOKED = 'TOKEN_REVOKED',
  TOKEN_EXPIRED = 'TOKEN_EXPIRED',
}
