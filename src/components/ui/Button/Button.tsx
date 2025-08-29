
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useTheme } from '@/theme';

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  title?: string;
  children?: React.ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  title,
  children,
  onPress,
  disabled = false,
  loading = false,
  fullWidth = false,
}) => {
  const theme = useTheme();

  const getButtonStyle = () => {
    const baseStyle = {
      borderRadius: theme.borderRadius.md,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      flexDirection: 'row' as const,
    };

    const sizeStyles = {
      sm: {
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
        minHeight: 32,
      },
      md: {
        paddingHorizontal: theme.spacing.lg,
        paddingVertical: theme.spacing.md,
        minHeight: 44,
      },
      lg: {
        paddingHorizontal: theme.spacing.xl,
        paddingVertical: theme.spacing.lg,
        minHeight: 52,
      },
    };

    const variantStyles = {
      primary: {
        backgroundColor: disabled ? theme.colors.secondary[300] : theme.colors.primary[500],
      },
      secondary: {
        backgroundColor: disabled ? theme.colors.secondary[100] : theme.colors.secondary[100],
        borderWidth: 1,
        borderColor: disabled ? theme.colors.secondary[300] : theme.colors.secondary[300],
      },
      ghost: {
        backgroundColor: 'transparent',
      },
      danger: {
        backgroundColor: disabled ? theme.colors.secondary[300] : theme.colors.error[500],
      },
    };

    return [
      baseStyle,
      sizeStyles[size],
      variantStyles[variant],
      fullWidth && { width: '100%' as const },
    ];
  };

  const getTextStyle = () => {
    const sizeStyles = {
      sm: { fontSize: theme.typography.fontSize.sm },
      md: { fontSize: theme.typography.fontSize.base },
      lg: { fontSize: theme.typography.fontSize.lg },
    };

    const variantStyles = {
      primary: {
        color: disabled ? theme.colors.secondary[500] : '#ffffff',
        fontFamily: theme.typography.fontFamily.semibold,
      },
      secondary: {
        color: disabled ? theme.colors.secondary[400] : theme.colors.secondary[700],
        fontFamily: theme.typography.fontFamily.semibold,
      },
      ghost: {
        color: disabled ? theme.colors.secondary[400] : theme.colors.primary[500],
        fontFamily: theme.typography.fontFamily.semibold,
      },
      danger: {
        color: disabled ? theme.colors.secondary[500] : '#ffffff',
        fontFamily: theme.typography.fontFamily.semibold,
      },
    };

    return [sizeStyles[size], variantStyles[variant]];
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading && (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' || variant === 'danger' ? '#ffffff' : theme.colors.primary[500]}
          style={{ marginRight: theme.spacing.sm }}
        />
      )}
      <Text style={getTextStyle()}>{title || children}</Text>
    </TouchableOpacity>
  );
};
