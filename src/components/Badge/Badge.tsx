import React, { ReactNode } from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useTheme } from '../../theme';

export type BadgeVariant = 'neutral' | 'primary' | 'success' | 'warning' | 'error' | 'info';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  icon?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function Badge({ label, variant = 'neutral', size = 'md', dot = false, icon, style }: BadgeProps) {
  const theme = useTheme();
  const colorMap = {
    neutral: { background: theme.colors.surfaceMuted, foreground: theme.colors.textSecondary, dot: theme.colors.textMuted },
    primary: { background: theme.colors.primarySoft, foreground: theme.colors.onPrimarySoft, dot: theme.colors.primary },
    success: { background: theme.colors.successSoft, foreground: theme.colors.onSuccessSoft, dot: theme.colors.success },
    warning: { background: theme.colors.warningSoft, foreground: theme.colors.onWarningSoft, dot: theme.colors.warning },
    error: { background: theme.colors.errorSoft, foreground: theme.colors.onErrorSoft, dot: theme.colors.error },
    info: { background: theme.colors.infoSoft, foreground: theme.colors.onInfoSoft, dot: theme.colors.info },
  }[variant];

  return (
    <View
      accessible
      accessibilityLabel={label}
      style={[
        styles.base,
        {
          backgroundColor: colorMap.background,
          borderRadius: theme.radii.full,
          minHeight: size === 'sm' ? 24 : 30,
          paddingHorizontal: size === 'sm' ? theme.spacing[2] : theme.spacing[3],
          paddingVertical: size === 'sm' ? 2 : 4,
        },
        style,
      ]}
    >
      {dot ? (
        <View
          style={[
            styles.dot,
            { backgroundColor: colorMap.dot, width: size === 'sm' ? 6 : 8, height: size === 'sm' ? 6 : 8 },
          ]}
        />
      ) : null}
      {icon}
      <Text style={[theme.typography.caption, { color: colorMap.foreground, fontSize: size === 'sm' ? 12 : 13 }]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
  },
  dot: {
    borderRadius: 9999,
  },
});
