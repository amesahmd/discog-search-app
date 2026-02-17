import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import { API_CONFIG, USER_AGENT } from '../constants/config';

/**
 * Create and configure the Axios instance
 * Includes default headers, timeout, and base URL
 */
const createApiClient = (): AxiosInstance => {
  const client = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    timeout: API_CONFIG.TIMEOUT,
    headers: {
      'Content-Type': 'application/json',
      'User-Agent': USER_AGENT,
    },
  });

  // Request interceptor for logging and adding auth tokens if needed
  client.interceptors.request.use(
    config => {
      // Log requests in development
      if (__DEV__) {
        console.log('🚀 API Request:', {
          method: config.method?.toUpperCase(),
          url: config.url,
          params: config.params,
        });
      }
      return config;
    },
    error => {
      console.error('❌ Request Error:', error);
      return Promise.reject(error);
    },
  );

  // Response interceptor for logging and error handling
  client.interceptors.response.use(
    (response: AxiosResponse) => {
      // Log successful responses in development
      if (__DEV__) {
        console.log('✅ API Response:', {
          status: response.status,
          url: response.config.url,
          data: response.data,
        });
      }
      return response;
    },
    (error: AxiosError) => {
      // Enhanced error logging
      if (__DEV__) {
        console.error('❌ API Error:', {
          message: error.message,
          status: error.response?.status,
          url: error.config?.url,
          data: error.response?.data,
        });
      }

      // Transform error for better handling
      const customError = {
        message: getErrorMessage(error),
        status: error.response?.status,
        data: error.response?.data,
      };

      return Promise.reject(customError);
    },
  );

  return client;
};

/**
 * Extract user-friendly error message from Axios error
 */
const getErrorMessage = (error: AxiosError): string => {
  if (error.response) {
    // Server responded with error status
    switch (error.response.status) {
      case 400:
        return 'Invalid request. Please check your input.';
      case 401:
        return 'Authentication required.';
      case 403:
        return 'Access forbidden.';
      case 404:
        return 'Resource not found.';
      case 429:
        return 'Too many requests. Please try again later.';
      case 500:
        return 'Server error. Please try again later.';
      default:
        return 'An error occurred. Please try again.';
    }
  } else if (error.request) {
    // Request made but no response received
    return 'Network error. Please check your connection.';
  } else {
    // Error in request setup
    return 'Request failed. Please try again.';
  }
};

// Export configured client instance
export const apiClient = createApiClient();

// Export types for use in other files
export type { AxiosError, AxiosResponse };
