export interface EntitlementType {
  id: number;
  name: string;
  description?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateEntitlementTypeDto {
  name: string;
  description?: string;
}

export interface UpdateEntitlementTypeDto {
  name: string;
  description?: string;
  isActive: boolean;
}