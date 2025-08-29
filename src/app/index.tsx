
import { useEffect } from 'react';
import { Redirect } from 'expo-router';
import { useAuth } from '@/features/authentication/hooks';
import { LoadingSpinner } from '@/components/feedback';

export default function Index() {
  const { user, isLoading, checkAuthStatus } = useAuth();

  useEffect(() => {
    checkAuthStatus();
  }, []);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (user) {
    return <Redirect href="/(tabs)/dashboard" />;
  }

  return <Redirect href="/(auth)/login" />;
}
