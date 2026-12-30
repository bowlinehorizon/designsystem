import React, { PropsWithChildren, ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Modal as NativeModal,
  Platform,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../../theme';

export interface ModalProps extends PropsWithChildren {
  visible: boolean;
  onClose: () => void;
  title?: string;
  footer?: ReactNode;
  closeOnBackdrop?: boolean;
  showCloseButton?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
}

export function Modal({
  visible,
  onClose,
  title,
  children,
  footer,
  closeOnBackdrop = true,
  showCloseButton = true,
  contentStyle,
}: ModalProps) {
  const theme = useTheme();

  return (
    <NativeModal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.root}
      >
        <View style={[StyleSheet.absoluteFill, { backgroundColor: theme.colors.overlay }]}>
          <Pressable
            testID="design-system-modal-backdrop"
            accessibilityRole="button"
            accessibilityLabel="Close dialog"
            disabled={!closeOnBackdrop}
            onPress={onClose}
            style={StyleSheet.absoluteFill}
          />
        </View>
        <View
          accessibilityViewIsModal
          style={[
            styles.content,
            {
              padding: theme.spacing[6],
              borderRadius: theme.radii['3xl'],
              backgroundColor: theme.colors.surfaceElevated,
              borderColor: theme.colors.border,
              ...theme.shadows.lg,
            },
            contentStyle,
          ]}
        >
          {title || showCloseButton ? (
            <View style={styles.header}>
              {title ? (
                <Text style={[theme.typography.heading, styles.title, { color: theme.colors.textPrimary }]}>{title}</Text>
              ) : (
                <View />
              )}
              {showCloseButton ? (
                <Pressable
                  testID="design-system-modal-close"
                  accessibilityRole="button"
                  accessibilityLabel="Close dialog"
                  hitSlop={12}
                  onPress={onClose}
                  style={({ pressed }) => [
                    styles.closeButton,
                    { borderRadius: theme.radii.full, backgroundColor: pressed ? theme.colors.surfaceMuted : theme.colors.transparent },
                  ]}
                >
                  <Text style={[styles.closeIcon, { color: theme.colors.textSecondary }]}>×</Text>
                </Pressable>
              ) : null}
            </View>
          ) : null}
          <View style={styles.body}>{children}</View>
          {footer ? <View style={styles.footer}>{footer}</View> : null}
        </View>
      </KeyboardAvoidingView>
    </NativeModal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  content: {
    width: '100%',
    maxWidth: 560,
    maxHeight: '85%',
    borderWidth: StyleSheet.hairlineWidth,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    marginBottom: 16,
  },
  title: {
    flex: 1,
  },
  closeButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIcon: {
    fontSize: 28,
    lineHeight: 30,
    fontWeight: '400',
  },
  body: {
    flexShrink: 1,
  },
  footer: {
    marginTop: 24,
  },
});
