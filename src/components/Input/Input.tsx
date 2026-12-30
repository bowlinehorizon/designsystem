import React, { forwardRef, ReactNode, useState } from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../../theme';
import { inputResetStyle } from './inputReset';

export interface InputProps extends TextInputProps {
  label?: string;
  helperText?: string;
  errorText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<TextStyle>;
}

export const Input = forwardRef<TextInput, InputProps>(function Input(
  {
    label,
    helperText,
    errorText,
    leftIcon,
    rightIcon,
    containerStyle,
    style,
    onFocus,
    onBlur,
    editable = true,
    accessibilityLabel,
    ...props
  },
  ref,
) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);
  const borderColor = errorText
    ? theme.colors.error
    : focused
      ? theme.colors.primary
      : theme.colors.borderStrong;

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? (
        <Text style={[theme.typography.label, { color: theme.colors.textPrimary }]}>{label}</Text>
      ) : null}
      <View
        style={[
          styles.field,
          {
            minHeight: 52,
            borderRadius: theme.radii.lg,
            borderColor,
            backgroundColor: editable ? theme.colors.surface : theme.colors.surfaceMuted,
            shadowColor: theme.colors.primary,
            shadowOpacity: focused && !errorText ? 0.18 : 0,
            shadowRadius: 3,
            shadowOffset: { width: 0, height: 0 },
          },
        ]}
      >
        {leftIcon ? <View style={styles.icon}>{leftIcon}</View> : null}
        <TextInput
          ref={ref}
          editable={editable}
          accessibilityLabel={accessibilityLabel ?? label}
          accessibilityState={{ disabled: !editable }}
          placeholderTextColor={theme.colors.textMuted}
          selectionColor={theme.colors.primary}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          // inputResetStyle bewusst an erster Stelle: Der plattformspezifische
          // Reset (web: Browser-Defaults) darf DS- und Nutzer-Styles nie ueberschreiben.
          style={[inputResetStyle, theme.typography.body, styles.input, { color: theme.colors.textPrimary }, style]}
          {...props}
        />
        {rightIcon ? <View style={styles.icon}>{rightIcon}</View> : null}
      </View>
      {errorText || helperText ? (
        <Text
          accessibilityLiveRegion="polite"
          style={[theme.typography.caption, { color: errorText ? theme.colors.onErrorSoft : theme.colors.textMuted }]}
        >
          {errorText ?? helperText}
        </Text>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: {
    gap: 8,
    width: '100%',
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    paddingHorizontal: 16,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 0,
  },
  icon: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
  },
});
