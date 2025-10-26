import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Beneficiary, CreateBeneficiaryDto, UpdateBeneficiaryDto, ImportResult } from '../types/beneficiary';
import { beneficiaryService } from '../services/beneficiaryService';

interface BeneficiaryContextType {
  beneficiaries: Beneficiary[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  loadBeneficiaries: () => Promise<void>;
  searchBeneficiaries: (term: string) => Promise<void>;
  createBeneficiary: (beneficiary: CreateBeneficiaryDto) => Promise<Beneficiary>;
  updateBeneficiary: (id: number, beneficiary: UpdateBeneficiaryDto) => Promise<Beneficiary>;
  deleteBeneficiary: (id: number) => Promise<void>;
  importBeneficiaries: (file: File) => Promise<ImportResult>;
  downloadTemplate: () => Promise<void>;
  clearError: () => void;
}

const BeneficiaryContext = createContext<BeneficiaryContextType | undefined>(undefined);

export const useBeneficiaryContext = () => {
  const context = useContext(BeneficiaryContext);
  if (!context) {
    throw new Error('useBeneficiaryContext must be used within a BeneficiaryProvider');
  }
  return context;
};

interface BeneficiaryProviderProps {
  children: ReactNode;
}

export const BeneficiaryProvider: React.FC<BeneficiaryProviderProps> = ({ children }) => {
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const handleError = useCallback((error: any) => {
    console.error('Beneficiary operation error:', error);
    if (error.response?.data?.message) {
      setError(error.response.data.message);
    } else if (error.message) {
      setError(error.message);
    } else {
      setError('An unexpected error occurred');
    }
  }, []);

  const loadBeneficiaries = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await beneficiaryService.getAllBeneficiaries();
      setBeneficiaries(data);
    } catch (error) {
      handleError(error);
    } finally {
      setLoading(false);
    }
  }, [handleError]);

  const searchBeneficiaries = useCallback(async (term: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = term 
        ? await beneficiaryService.searchBeneficiaries(term)
        : await beneficiaryService.getAllBeneficiaries();
      setBeneficiaries(data);
    } catch (error) {
      handleError(error);
    } finally {
      setLoading(false);
    }
  }, [handleError]);

  const createBeneficiary = useCallback(async (beneficiary: CreateBeneficiaryDto): Promise<Beneficiary> => {
    try {
      setError(null);
      const newBeneficiary = await beneficiaryService.createBeneficiary(beneficiary);
      setBeneficiaries(prev => [...prev, newBeneficiary]);
      return newBeneficiary;
    } catch (error) {
      handleError(error);
      throw error;
    }
  }, [handleError]);

  const updateBeneficiary = useCallback(async (id: number, beneficiary: UpdateBeneficiaryDto): Promise<Beneficiary> => {
    try {
      setError(null);
      const updatedBeneficiary = await beneficiaryService.updateBeneficiary(id, beneficiary);
      setBeneficiaries(prev => prev.map(b => b.id === id ? updatedBeneficiary : b));
      return updatedBeneficiary;
    } catch (error) {
      handleError(error);
      throw error;
    }
  }, [handleError]);

  const deleteBeneficiary = useCallback(async (id: number): Promise<void> => {
    try {
      setError(null);
      await beneficiaryService.deleteBeneficiary(id);
      setBeneficiaries(prev => prev.filter(b => b.id !== id));
    } catch (error) {
      handleError(error);
      throw error;
    }
  }, [handleError]);

  const importBeneficiaries = useCallback(async (file: File): Promise<ImportResult> => {
    try {
      setError(null);
      const result = await beneficiaryService.importBeneficiaries(file);
      
      if (result.success) {
        await loadBeneficiaries();
      }
      
      return result;
    } catch (error) {
      handleError(error);
      throw error;
    }
  }, [handleError, loadBeneficiaries]);

  const downloadTemplate = useCallback(async (): Promise<void> => {
    try {
      setError(null);
      const blob = await beneficiaryService.downloadTemplate();
      
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'beneficiary_template.xlsx';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      handleError(error);
      throw error;
    }
  }, [handleError]);

  const value: BeneficiaryContextType = {
    beneficiaries,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    loadBeneficiaries,
    searchBeneficiaries,
    createBeneficiary,
    updateBeneficiary,
    deleteBeneficiary,
    importBeneficiaries,
    downloadTemplate,
    clearError
  };

  return (
    <BeneficiaryContext.Provider value={value}>
      {children}
    </BeneficiaryContext.Provider>
  );
};