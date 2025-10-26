import { EntitlementType } from './entitlementType';

export interface Beneficiary {
  id: number;
  lastName?: string;
  firstName?: string;
  phone?: string;
  email?: string;
  nationalId: string;
  address?: string;
  numberOfPeople: number;
  cardNumber?: string;
  entitlementTypeId?: number;
  entitlementType?: EntitlementType;
  cardStatus: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateBeneficiaryDto {
  lastName?: string;
  firstName?: string;
  phone?: string;
  email?: string;
  nationalId: string;
  address?: string;
  numberOfPeople: number;
  cardNumber?: string;
  entitlementTypeId?: number;
}

export interface UpdateBeneficiaryDto {
  lastName?: string;
  firstName?: string;
  phone?: string;
  email?: string;
  nationalId: string;
  address?: string;
  numberOfPeople: number;
  cardNumber?: string;
  entitlementTypeId?: number;
}

export interface ImportResult {
  success: boolean;
  message: string;
  totalRows: number;
  successfulRows: number;
  errors: ImportError[];
}

export interface ImportError {
  rowNumber: number;
  nationalId: string;
  errorMessage: string;
}