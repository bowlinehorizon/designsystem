import React from 'react';
import { Pressable, PressableProps, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useTheme } from '../../theme';

export interface CheckboxProps extends Omit<PressableProps, 'onPress' | 'style' | 'children' | 'accessibilityRole' | 'accessibilityState'> {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  indeterminate?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Checkbox({
  checked,
  onCheckedChange,
  label,
  description,
  indeterminate = false,
  disabled = false,
  style,
  accessibilityLabel,
  ...props
}: CheckboxProps) {
  const theme = useTheme();
  const active = checked || indeterminate;

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ checked: indeterminate ? 'mixed' : checked, disabled }}
      disabled={disabled}
      onPress={() => onCheckedChange(!checked)}
      style={({ pressed }) => [
        styles.base,
        { opacity: disabled ? 0.45 : 1, transform: pressed && !disabled ? [{ scale: 0.99 }] : undefined },
        style,
      ]}
      {...props}
    >
      <View
        style={[
          styles.box,
          {
            borderRadius: theme.radii.sm,
            borderColor: active ? theme.colors.primary : theme.colors.borderStrong,
            backgroundColor: active ? theme.colors.primary : theme.colors.surface,
          },
        ]}
      >
        {active ? (
          <Text style={[styles.mark, { color: theme.colors.onPrimary }]}>{indeterminate ? '−' : '✓'}</Text>
        ) : null}
      </View>
      {label || description ? (
        <View style={styles.copy}>
          {label ? (
            <Text style={[theme.typography.bodyStrong, { color: theme.colors.textPrimary, fontSize: 15, lineHeight: 22 }]}>
              {label}
            </Text>
          ) : null}
          {description ? (
            <Text style={[theme.typography.caption, { color: theme.colors.textMuted }]}>{description}</Text>
          ) : null}
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    // Box oben buendig mit dem eigenen (ggf. mehrzeiligen) Label.
    // Bewusst KEIN alignSelf hier: Die Ausrichtung im Eltern-Layout
    // (z. B. vertikal zentrieren in einer Zeile) obliegt dem Parent.
    alignItems: 'flex-start',
    gap: 12,
  },
  box: {
    width: 24,
    height: 24,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mark: {
    fontSize: 17,
    lineHeight: 20,
    fontWeight: '700',
  },
  copy: {
    flexShrink: 1,
    gap: 2,
  },
});
