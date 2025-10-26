import { ValidationError } from '../types/user';

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateIsraeliPhone = (phone: string): boolean => {
  // Israeli phone formats: 05X-XXXXXXX or 0X-XXXXXXX
  const israeliPhoneRegex = /^(0[2-9]\d{1}-?\d{7}|05[0-9]\d{1}-?\d{6})$/;
  return israeliPhoneRegex.test(phone);
};

export const validatePassword = (password: string): boolean => {
  return password.length >= 6;
};

export const validateFullName = (fullName: string): boolean => {
  return fullName.trim().length >= 2;
};

export const validateCreateUser = (userData: {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (!validateFullName(userData.fullName)) {
    errors.push({
      field: 'fullName',
      message: 'Full name must be at least 2 characters long'
    });
  }

  if (!validateEmail(userData.email)) {
    errors.push({
      field: 'email',
      message: 'Please enter a valid email address'
    });
  }

  if (!validateIsraeliPhone(userData.phone)) {
    errors.push({
      field: 'phone',
      message: 'Please enter a valid Israeli phone number (e.g., 050-1234567)'
    });
  }

  if (!validatePassword(userData.password)) {
    errors.push({
      field: 'password',
      message: 'Password must be at least 6 characters long'
    });
  }

  if (userData.password !== userData.confirmPassword) {
    errors.push({
      field: 'confirmPassword',
      message: 'Passwords do not match'
    });
  }

  return errors;
};

export const validateUpdateUser = (userData: {
  fullName: string;
  email: string;
  phone: string;
  password?: string;
  confirmPassword?: string;
}): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (!validateFullName(userData.fullName)) {
    errors.push({
      field: 'fullName',
      message: 'Full name must be at least 2 characters long'
    });
  }

  if (!validateEmail(userData.email)) {
    errors.push({
      field: 'email',
      message: 'Please enter a valid email address'
    });
  }

  if (!validateIsraeliPhone(userData.phone)) {
    errors.push({
      field: 'phone',
      message: 'Please enter a valid Israeli phone number (e.g., 050-1234567)'
    });
  }

  if (userData.password && !validatePassword(userData.password)) {
    errors.push({
      field: 'password',
      message: 'Password must be at least 6 characters long'
    });
  }

  if (userData.password && userData.password !== userData.confirmPassword) {
    errors.push({
      field: 'confirmPassword',
      message: 'Passwords do not match'
    });
  }

  return errors;
};