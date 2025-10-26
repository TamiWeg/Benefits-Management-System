import { UserRole } from '../types/user';

export const USER_ROLE_LABELS = {
  [UserRole.Manager]: 'Manager',
  [UserRole.Coordinator]: 'Call Center Supervisor',
  [UserRole.Clerk]: 'Clerk'
};

export const USER_ROLE_OPTIONS = [
  { value: UserRole.Manager, label: USER_ROLE_LABELS[UserRole.Manager] },
  { value: UserRole.Coordinator, label: USER_ROLE_LABELS[UserRole.Coordinator] },
  { value: UserRole.Clerk, label: USER_ROLE_LABELS[UserRole.Clerk] }
];

export const getRoleLabel = (role: UserRole): string => {
  return USER_ROLE_LABELS[role] || 'Unknown';
};