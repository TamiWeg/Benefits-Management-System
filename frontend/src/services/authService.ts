import api from './api';
import { LoginCredentials, AuthResponse, UserRole } from '../types/user';

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/login', credentials);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await api.post('/auth/logout');
  },

  setToken: (token: string): void => {
    localStorage.setItem('authToken', token);
    api.defaults.headers.Authorization = `Bearer ${token}`;
  },

  getToken: (): string | null => {
    return localStorage.getItem('authToken');
  },

  removeToken: (): void => {
    localStorage.removeItem('authToken');
    delete api.defaults.headers.Authorization;
  },

  isAuthenticated: (): boolean => {
    const token = authService.getToken();
    if (!token) return false;
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const now = Date.now() / 1000;
      return payload.exp > now;
    } catch {
      return false;
    }
  },

  getCurrentUser: (): any | null => {
    const token = authService.getToken();
    if (!token) return null;
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const roleString = payload.role || payload.Role || payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];
      
      // Map string role to enum value
      let role: UserRole;
      switch (roleString) {
        case 'Manager':
          role = UserRole.Manager;
          break;
        case 'Coordinator':
          role = UserRole.Coordinator;
          break;
        case 'Clerk':
          role = UserRole.Clerk;
          break;
        default:
          console.warn('Unknown role:', roleString);
          role = UserRole.Clerk; // Default to lowest permission
      }
      
      return {
        id: parseInt(payload.UserId || payload.nameid || payload.sub),
        fullName: payload.unique_name || payload.name || payload.given_name,
        email: payload.email,
        role: role
      };
    } catch (error) {
      console.error('Error parsing JWT token:', error);
      return null;
    }
  }
};