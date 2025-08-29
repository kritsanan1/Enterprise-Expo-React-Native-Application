import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAuth } from '@/features/authentication/hooks';
import { Button } from '@/components/ui';
import { useTheme } from '@/theme';

export const DashboardScreen: React.FC = () => {
  const { user, logout } = useAuth();
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.secondary[50] }]}>
      <Text style={[styles.title, { color: theme.colors.secondary[900] }]}>
        Dashboard
      </Text>
      
      <Text style={[styles.welcome, { color: theme.colors.secondary[700] }]}>
        Welcome back, {user?.name || user?.email || 'User'}!
      </Text>

      <View style={styles.content}>
        <Text style={[styles.text, { color: theme.colors.secondary[600] }]}>
          This is your dashboard. Here you can view your account information and manage your settings.
        </Text>
      </View>

      <Button
        title="Sign Out"
        onPress={logout}
        variant="secondary"
        size="md"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  welcome: {
    fontSize: 18,
    marginBottom: 32,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
});