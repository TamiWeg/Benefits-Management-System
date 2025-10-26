import apiClient from './api';
import { Beneficiary, CreateBeneficiaryDto, UpdateBeneficiaryDto, ImportResult } from '../types/beneficiary';

export const beneficiaryService = {
  async getAllBeneficiaries(): Promise<Beneficiary[]> {
    const response = await apiClient.get<Beneficiary[]>('/beneficiary');
    return response.data;
  },

  async searchBeneficiaries(searchTerm: string): Promise<Beneficiary[]> {
    const response = await apiClient.get<Beneficiary[]>('/beneficiary/search', {
      params: { searchTerm }
    });
    return response.data;
  },

  async getBeneficiaryById(id: number): Promise<Beneficiary> {
    const response = await apiClient.get<Beneficiary>(`/beneficiary/${id}`);
    return response.data;
  },

  async createBeneficiary(beneficiary: CreateBeneficiaryDto): Promise<Beneficiary> {
    const response = await apiClient.post<Beneficiary>('/beneficiary', beneficiary);
    return response.data;
  },

  async updateBeneficiary(id: number, beneficiary: UpdateBeneficiaryDto): Promise<Beneficiary> {
    const response = await apiClient.put<Beneficiary>(`/beneficiary/${id}`, beneficiary);
    return response.data;
  },

  async deleteBeneficiary(id: number): Promise<void> {
    await apiClient.delete(`/beneficiary/${id}`);
  },

  async importBeneficiaries(file: File): Promise<ImportResult> {
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await apiClient.post<ImportResult>('/beneficiary/import', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    } catch (error: any) {
      // If the error is a 400 with validation errors, extract the ImportResult from the error response
      if (error.response?.status === 400 && error.response?.data) {
        return error.response.data as ImportResult;
      }
      // For other errors, re-throw
      throw error;
    }
  },

  async downloadTemplate(): Promise<Blob> {
    const response = await apiClient.get('/beneficiary/template', {
      responseType: 'blob'
    });
    return response.data;
  },

  async getBeneficiaryByNationalId(nationalId: string): Promise<Beneficiary | null> {
    try {
      const response = await apiClient.get<Beneficiary>(`/beneficiary/national-id/${nationalId}`);
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null; // Beneficiary not found
      }
      throw error;
    }
  },

  async associateCard(nationalId: string, cardNumber: string): Promise<Beneficiary> {
    const response = await apiClient.patch<Beneficiary>(`/beneficiary/associate-card`, {
      nationalId,
      cardNumber
    });
    return response.data;
  },

  async checkCardExists(cardNumber: string): Promise<boolean> {
    try {
      const response = await apiClient.get<{ exists: boolean }>(`/beneficiary/check-card/${cardNumber}`);
      return response.data.exists;
    } catch (error) {
      return false;
    }
  }
};