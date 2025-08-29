import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAuth } from '../hooks/useAuth';
import { Button } from '@/components/ui';
import { useTheme } from '@/theme';

export const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading, error } = useAuth();
  const theme = useTheme();

  const handleLogin = async () => {
    try {
      await login({ email, password });
    } catch (err) {
      // Error handled by auth slice
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.secondary[50] }]}>
      <View style={styles.form}>
        <Text style={[styles.title, { color: theme.colors.secondary[900] }]}>
          Sign In
        </Text>
        
        {error && (
          <Text style={[styles.error, { color: theme.colors.error[500] }]}>
            {error}
          </Text>
        )}

        <Button
          title={isLoading ? "Signing In..." : "Sign In"}
          onPress={handleLogin}
          disabled={isLoading || !email || !password}
          variant="primary"
          size="lg"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  form: {
    gap: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 32,
  },
  error: {
    textAlign: 'center',
    marginBottom: 16,
  },
});