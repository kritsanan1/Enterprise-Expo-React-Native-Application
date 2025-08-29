import { InternalAxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const authInterceptor = {
  request: async (config: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> => {
    try {
      const token = await AsyncStorage.getItem('persist:root');
      if (token) {
        const parsedToken = JSON.parse(token);
        const authState = JSON.parse(parsedToken.auth || '{}');
        
        if (authState.token && config.headers) {
          config.headers.Authorization = `Bearer ${authState.token}`;
        }
      }
    } catch (error) {
      console.warn('Failed to get auth token from storage:', error);
    }
    
    return config;
  },

  requestError: (error: AxiosError): Promise<AxiosError> => {
    return Promise.reject(error);
  },

  response: (response: AxiosResponse): AxiosResponse => {
    return response;
  },

  responseError: async (error: AxiosError): Promise<AxiosError> => {
    if (error.response?.status === 401) {
      // Token expired or invalid, logout user
      try {
        await AsyncStorage.removeItem('persist:root');
        // You could also dispatch a logout action here if needed
      } catch (storageError) {
        console.warn('Failed to clear auth storage:', storageError);
      }
    }
    
    return Promise.reject(error);
  },
};