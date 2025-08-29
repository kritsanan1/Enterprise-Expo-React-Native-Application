
import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';
import { config } from '@/config/env';
import { authInterceptor } from '../interceptors';

export const httpClient = axios.create({
  baseURL: config.apiUrl,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
httpClient.interceptors.request.use(
  authInterceptor.request,
  authInterceptor.requestError
);

// Response interceptor
httpClient.interceptors.response.use(
  authInterceptor.response,
  authInterceptor.responseError
);

export type { AxiosRequestConfig, AxiosResponse };
