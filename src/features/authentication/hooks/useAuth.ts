
import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/store';
import { authActions, authSelectors } from '../store';
import type { LoginCredentials, SignupCredentials } from '../types';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, isLoading, error } = useAppSelector(authSelectors.selectAuth);

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      return dispatch(authActions.login(credentials));
    },
    [dispatch]
  );

  const signup = useCallback(
    async (credentials: SignupCredentials) => {
      return dispatch(authActions.signup(credentials));
    },
    [dispatch]
  );

  const logout = useCallback(() => {
    dispatch(authActions.logout());
  }, [dispatch]);

  const checkAuthStatus = useCallback(() => {
    dispatch(authActions.checkAuthStatus());
  }, [dispatch]);

  return {
    user,
    isLoading,
    error,
    login,
    signup,
    logout,
    checkAuthStatus,
  };
};
