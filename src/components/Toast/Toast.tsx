import React, { createContext, PropsWithChildren, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { useTheme } from '../../theme';

export type ToastVariant = 'default' | 'success' | 'warning' | 'error' | 'info';
export type ToastPosition = 'top' | 'bottom';

export interface ToastOptions {
  title: string;
  message?: string;
  variant?: ToastVariant;
  duration?: number;
  position?: ToastPosition;
}

interface ActiveToast extends ToastOptions {
  id: string;
}

interface ToastContextValue {
  showToast: (options: ToastOptions) => string;
  hideToast: (id?: string) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function ToastProvider({ children }: PropsWithChildren) {
  const theme = useTheme();
  const reducedMotion = useReducedMotion();
  const [toast, setToast] = useState<ActiveToast | null>(null);
  const counter = useRef(0);
  const progress = useRef(new Animated.Value(0)).current;

  const hideToast = useCallback((id?: string) => {
    setToast((current) => {
      if (!current || (id && current.id !== id)) {
        return current;
      }
      return null;
    });
  }, []);

  const showToast = useCallback((options: ToastOptions) => {
    counter.current += 1;
    const id = `toast-${counter.current}`;
    setToast({ duration: 4000, position: 'bottom', variant: 'default', ...options, id });
    return id;
  }, []);

  useEffect(() => {
    if (!toast) {
      return;
    }
    progress.setValue(0);
    Animated.timing(progress, {
      toValue: 1,
      duration: reducedMotion ? 0 : 180,
      useNativeDriver: true,
    }).start();
    const timer = setTimeout(() => hideToast(toast.id), toast.duration);
    return () => clearTimeout(timer);
  }, [hideToast, progress, reducedMotion, toast]);

  const value = useMemo(() => ({ showToast, hideToast }), [hideToast, showToast]);
  const accent = toast
    ? {
        default: theme.colors.primary,
        success: theme.colors.success,
        warning: theme.colors.warning,
        error: theme.colors.error,
        info: theme.colors.info,
      }[toast.variant ?? 'default']
    : theme.colors.primary;

  return (
    <ToastContext.Provider value={value}>
      <View style={styles.provider}>
        {children}
        {toast ? (
          <View
            pointerEvents="box-none"
            style={[
              styles.overlay,
              toast.position === 'top' ? styles.top : styles.bottom,
            ]}
          >
            <Animated.View
              accessibilityLiveRegion="polite"
              accessibilityRole="alert"
              style={[
                styles.toast,
                {
                  borderColor: theme.colors.border,
                  borderRadius: theme.radii.lg,
                  backgroundColor: theme.colors.surfaceElevated,
                  opacity: progress,
                  transform: [
                    {
                      translateY: progress.interpolate({
                        inputRange: [0, 1],
                        outputRange: toast.position === 'top' ? [-12, 0] : [12, 0],
                      }),
                    },
                  ],
                  ...theme.shadows.md,
                },
              ]}
            >
              <View style={[styles.accent, { backgroundColor: accent }]} />
              <View style={styles.copy}>
                <Text style={[theme.typography.bodyStrong, { color: theme.colors.textPrimary, fontSize: 15, lineHeight: 22 }]}>
                  {toast.title}
                </Text>
                {toast.message ? (
                  <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>{toast.message}</Text>
                ) : null}
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Dismiss notification"
                hitSlop={12}
                onPress={() => hideToast(toast.id)}
              >
                <Text style={[styles.close, { color: theme.colors.textMuted }]}>×</Text>
              </Pressable>
            </Animated.View>
          </View>
        ) : null}
      </View>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

const styles = StyleSheet.create({
  provider: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 9999,
    alignItems: 'center',
  },
  top: {
    top: 56,
  },
  bottom: {
    bottom: 32,
  },
  toast: {
    width: '100%',
    maxWidth: 520,
    minHeight: 64,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingLeft: 18,
    paddingRight: 14,
    overflow: 'hidden',
    gap: 12,
  },
  accent: {
    width: 4,
    alignSelf: 'stretch',
    borderRadius: 9999,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  close: {
    fontSize: 24,
    lineHeight: 26,
    paddingHorizontal: 4,
  },
});
