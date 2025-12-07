import { apiClient } from '../api/client';
import type {
  LoginResponse,
  RegisterResponse,
  LogoutResponse,
  ProfileResponse,
  User,
} from '../types/api';

export const authService = {
  async register(email: string, password: string): Promise<User> {
    const response = await apiClient.request<{
      access_token: string;
      refresh_token: string;
      user: User;
    }>('/api/v1/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (!response.success || !response.data) {
      throw new Error(response.error?.message || 'Registration failed');
    }

    apiClient.setAccessToken(response.data.access_token);
    apiClient.setRefreshToken(response.data.refresh_token);

    return response.data.user;
  },

  async login(email: string, password: string): Promise<User> {
    const response = await apiClient.request<{
      access_token: string;
      refresh_token: string;
      user: User;
    }>('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (!response.success || !response.data) {
      throw new Error(response.error?.message || 'Login failed');
    }

    apiClient.setAccessToken(response.data.access_token);
    apiClient.setRefreshToken(response.data.refresh_token);

    return response.data.user;
  },

  async logout(): Promise<void> {
    const refreshToken = apiClient.getRefreshToken();

    if (refreshToken) {
      try {
        await apiClient.request<never>('/api/v1/auth/logout', {
          method: 'POST',
          body: JSON.stringify({ refresh_token: refreshToken }),
        });
      } catch (error) {
        // Continue with logout even if API call fails
        console.error('Logout API call failed:', error);
      }
    }

    apiClient.clearTokens();
  },

  async getProfile(): Promise<User> {
    const response = await apiClient.request<User>('/api/v1/users/me', {
      method: 'GET',
    });

    if (!response.success || !response.data) {
      throw new Error(response.error?.message || 'Failed to fetch profile');
    }

    return response.data;
  },

  isAuthenticated(): boolean {
    return !!apiClient.getAccessToken();
  },
};
