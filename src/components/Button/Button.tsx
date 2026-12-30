import React, { ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../../theme';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends Omit<PressableProps, 'style' | 'children'> {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

const heights: Record<ButtonSize, number> = { sm: 40, md: 52, lg: 56 };

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  style,
  labelStyle,
  ...props
}: ButtonProps) {
  const theme = useTheme();
  const isDisabled = disabled || loading;
  const colors = {
    primary: { background: theme.colors.primary, border: theme.colors.primary, text: theme.colors.onPrimary },
    secondary: { background: theme.colors.surface, border: theme.colors.borderStrong, text: theme.colors.textPrimary },
    ghost: { background: theme.colors.transparent, border: theme.colors.transparent, text: theme.colors.primaryPressed },
    danger: { background: theme.colors.error, border: theme.colors.error, text: theme.colors.onError },
  }[variant];
  const horizontalPadding = { sm: theme.spacing[4], md: theme.spacing[5], lg: theme.spacing[6] }[size];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        {
          minHeight: heights[size],
          paddingHorizontal: horizontalPadding,
          borderRadius: theme.radii.lg,
          backgroundColor: pressed && variant === 'primary' ? theme.colors.primaryPressed : colors.background,
          borderColor: colors.border,
          opacity: isDisabled ? 0.45 : 1,
          transform: pressed && !isDisabled ? [{ scale: 0.98 }] : undefined,
        },
        fullWidth && styles.fullWidth,
        style,
      ]}
      {...props}
    >
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator size="small" color={colors.text} />
        ) : (
          leftIcon
        )}
        <Text
          numberOfLines={1}
          style={[
            theme.typography.button,
            { color: colors.text, fontSize: size === 'sm' ? 14 : 16 },
            labelStyle,
          ]}
        >
          {label}
        </Text>
        {!loading && rightIcon}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  fullWidth: {
    alignSelf: 'stretch',
    width: '100%',
  },
});
