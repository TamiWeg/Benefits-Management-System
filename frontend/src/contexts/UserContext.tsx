import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { User, CreateUser, UpdateUser, UserRole } from '../types/user';
import { userService } from '../services/userService';

interface UserContextType {
  users: User[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
  availableRoles: UserRole[];
  
  fetchUsers: () => Promise<void>;
  searchUsers: (term: string) => Promise<void>;
  createUser: (userData: CreateUser) => Promise<User>;
  updateUser: (id: number, userData: UpdateUser) => Promise<User>;
  deleteUser: (id: number) => Promise<void>;
  fetchAvailableRoles: () => Promise<void>;
  clearError: () => void;
  setSearchTerm: (term: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUsers = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUsers must be used within a UserProvider');
  }
  return context;
};

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [availableRoles, setAvailableRoles] = useState<UserRole[]>([]);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await userService.getAll();
      setUsers(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch users');
    } finally {
      setLoading(false);
    }
  }, []);

  const searchUsers = useCallback(async (term: string) => {
    setLoading(true);
    setError(null);
    setSearchTerm(term);
    try {
      const data = await userService.search(term);
      setUsers(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to search users');
    } finally {
      setLoading(false);
    }
  }, []);

  const createUser = useCallback(async (userData: CreateUser): Promise<User> => {
    setLoading(true);
    setError(null);
    try {
      const newUser = await userService.create(userData);
      setUsers(prev => [...prev, newUser].sort((a, b) => {
        if (a.role !== b.role) return a.role - b.role;
        return a.fullName.localeCompare(b.fullName);
      }));
      return newUser;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to create user';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateUser = useCallback(async (id: number, userData: UpdateUser): Promise<User> => {
    setLoading(true);
    setError(null);
    try {
      const updatedUser = await userService.update(id, userData);
      setUsers(prev => prev.map(user => 
        user.id === id ? updatedUser : user
      ).sort((a, b) => {
        if (a.role !== b.role) return a.role - b.role;
        return a.fullName.localeCompare(b.fullName);
      }));
      return updatedUser;
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to update user';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteUser = useCallback(async (id: number): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      await userService.delete(id);
      setUsers(prev => prev.filter(user => user.id !== id));
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to delete user';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchAvailableRoles = useCallback(async () => {
    try {
      const roles = await userService.getAvailableRoles();
      setAvailableRoles(roles);
    } catch (err: any) {
      console.error('Failed to fetch available roles:', err);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value: UserContextType = {
    users,
    loading,
    error,
    searchTerm,
    availableRoles,
    fetchUsers,
    searchUsers,
    createUser,
    updateUser,
    deleteUser,
    fetchAvailableRoles,
    clearError,
    setSearchTerm
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};