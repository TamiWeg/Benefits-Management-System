import api from './api';
import { User, CreateUser, UpdateUser, UserRole } from '../types/user';

export const userService = {
  getAll: async (): Promise<User[]> => {
    const response = await api.get<User[]>('/users');
    return response.data;
  },

  getById: async (id: number): Promise<User> => {
    const response = await api.get<User>(`/users/${id}`);
    return response.data;
  },

  create: async (userData: CreateUser): Promise<User> => {
    const response = await api.post<User>('/users', userData);
    return response.data;
  },

  update: async (id: number, userData: UpdateUser): Promise<User> => {
    const response = await api.put<User>(`/users/${id}`, userData);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/users/${id}`);
  },

  search: async (searchTerm: string): Promise<User[]> => {
    const response = await api.get<User[]>(`/users/search?searchTerm=${encodeURIComponent(searchTerm)}`);
    return response.data;
  },

  getAvailableRoles: async (): Promise<UserRole[]> => {
    const response = await api.get<UserRole[]>('/users/available-roles');
    return response.data;
  }
};