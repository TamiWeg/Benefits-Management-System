export const ENV = {
  API_URL: import.meta.env.VITE_API_URL || 'http://localhost:5285/api',
  ENV: import.meta.env.VITE_ENV || 'development',
  IS_DEV: import.meta.env.VITE_ENV === 'development',
  IS_PROD: import.meta.env.VITE_ENV === 'production',
};