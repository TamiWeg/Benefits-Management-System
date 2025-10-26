export enum UserRole {
  Manager = 1,
  Coordinator = 2,
  Clerk = 3
}

export interface User {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  roleName: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUser {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
}

export interface UpdateUser {
  fullName: string;
  email: string;
  phone: string;
  password?: string;
  confirmPassword?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface ValidationError {
  field: string;
  message: string;
}