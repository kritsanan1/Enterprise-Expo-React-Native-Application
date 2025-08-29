
import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/theme';

interface LoadingSpinnerProps {
  size?: 'small' | 'large';
  text?: string;
  fullScreen?: boolean;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'large',
  text,
  fullScreen = false,
}) => {
  const theme = useTheme();

  const containerStyle = [
    styles.container,
    fullScreen && styles.fullScreen,
    { backgroundColor: fullScreen ? theme.colors.secondary[50] : 'transparent' },
  ];

  return (
    <View style={containerStyle}>
      <ActivityIndicator size={size} color={theme.colors.primary[500]} />
      {text && (
        <Text style={[styles.text, { color: theme.colors.secondary[600], marginTop: theme.spacing.md }]}>
          {text}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  fullScreen: {
    flex: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 999,
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
  },
});
