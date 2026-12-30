import React, { PropsWithChildren } from 'react';
import { GestureResponderEvent, Pressable, StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../theme';

export type CardVariant = 'elevated' | 'outlined' | 'filled';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps extends PropsWithChildren {
  variant?: CardVariant;
  padding?: CardPadding;
  onPress?: (event: GestureResponderEvent) => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

export function Card({
  children,
  variant = 'elevated',
  padding = 'md',
  onPress,
  disabled = false,
  style,
  accessibilityLabel,
}: CardProps) {
  const theme = useTheme();
  const paddingValue = {
    none: theme.spacing.none,
    sm: theme.spacing[3],
    md: theme.spacing[5],
    lg: theme.spacing[6],
  }[padding];
  const variantStyle = {
    elevated: {
      backgroundColor: theme.colors.surfaceElevated,
      borderColor: theme.colors.border,
      borderWidth: StyleSheet.hairlineWidth,
      ...theme.shadows.sm,
    },
    outlined: {
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.borderStrong,
      borderWidth: 1,
    },
    filled: {
      backgroundColor: theme.colors.surfaceMuted,
      borderColor: theme.colors.transparent,
      borderWidth: 0,
    },
  }[variant];

  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: disabled && Boolean(onPress) }}
      disabled={!onPress || disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        { padding: paddingValue, borderRadius: theme.radii['2xl'] },
        variantStyle,
        pressed && onPress && !disabled ? { transform: [{ scale: 0.99 }] } : null,
        disabled && onPress ? { opacity: 0.45 } : null,
        style,
      ]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: 'stretch',
  },
});
