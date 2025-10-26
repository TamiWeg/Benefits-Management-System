import api from './api';
import { EntitlementType, CreateEntitlementTypeDto, UpdateEntitlementTypeDto } from '../types/entitlementType';

export const entitlementTypeService = {
  getAll: async (): Promise<EntitlementType[]> => {
    const response = await api.get('/entitlementtype');
    return response.data;
  },

  getActive: async (): Promise<EntitlementType[]> => {
    const response = await api.get('/entitlementtype/active');
    return response.data;
  },

  getById: async (id: number): Promise<EntitlementType> => {
    const response = await api.get(`/entitlementtype/${id}`);
    return response.data;
  },

  create: async (data: CreateEntitlementTypeDto): Promise<EntitlementType> => {
    const response = await api.post('/entitlementtype', data);
    return response.data;
  },

  update: async (id: number, data: UpdateEntitlementTypeDto): Promise<EntitlementType> => {
    const response = await api.put(`/entitlementtype/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/entitlementtype/${id}`);
  }
};