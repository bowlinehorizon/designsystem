import React, { PropsWithChildren, ReactNode, useEffect, useRef } from 'react';
import { Animated, Modal as NativeModal, Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { useTheme } from '../../theme';

export interface BottomSheetProps extends PropsWithChildren {
  visible: boolean;
  onClose: () => void;
  title?: string;
  footer?: ReactNode;
  dismissOnBackdrop?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
}

export function BottomSheet({
  visible,
  onClose,
  title,
  children,
  footer,
  dismissOnBackdrop = true,
  contentStyle,
}: BottomSheetProps) {
  const theme = useTheme();
  const reducedMotion = useReducedMotion();
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      progress.setValue(0);
      Animated.timing(progress, {
        toValue: 1,
        duration: reducedMotion ? 0 : 240,
        useNativeDriver: true,
      }).start();
    }
  }, [progress, reducedMotion, visible]);

  return (
    <NativeModal visible={visible} transparent animationType="none" statusBarTranslucent onRequestClose={onClose}>
      <View style={styles.root}>
        <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: theme.colors.overlay, opacity: progress }]}>
          <Pressable
            testID="design-system-bottom-sheet-backdrop"
            accessibilityRole="button"
            accessibilityLabel="Close bottom sheet"
            disabled={!dismissOnBackdrop}
            onPress={onClose}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>
        <Animated.View
          accessibilityViewIsModal
          style={[
            styles.content,
            {
              paddingHorizontal: theme.spacing[6],
              paddingTop: theme.spacing[3],
              paddingBottom: theme.spacing[8],
              borderTopLeftRadius: theme.radii['3xl'],
              borderTopRightRadius: theme.radii['3xl'],
              backgroundColor: theme.colors.surfaceElevated,
              borderColor: theme.colors.border,
              transform: [
                {
                  translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [480, 0] }),
                },
              ],
            },
            contentStyle,
          ]}
        >
          <View style={[styles.grabber, { backgroundColor: theme.colors.borderStrong }]} />
          {title ? (
            <View style={styles.header}>
              <Text style={[theme.typography.heading, { color: theme.colors.textPrimary }]}>{title}</Text>
              <Pressable testID="design-system-bottom-sheet-close" accessibilityRole="button" accessibilityLabel="Close bottom sheet" hitSlop={12} onPress={onClose}>
                <Text style={[styles.closeIcon, { color: theme.colors.textSecondary }]}>×</Text>
              </Pressable>
            </View>
          ) : null}
          <View>{children}</View>
          {footer ? <View style={styles.footer}>{footer}</View> : null}
        </Animated.View>
      </View>
    </NativeModal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  content: {
    width: '100%',
    maxWidth: 720,
    maxHeight: '90%',
    alignSelf: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    ...{ shadowColor: '#000000', shadowOffset: { width: 0, height: -8 }, shadowOpacity: 0.12, shadowRadius: 24, elevation: 16 },
  },
  grabber: {
    width: 40,
    height: 4,
    borderRadius: 9999,
    alignSelf: 'center',
    marginBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    marginBottom: 20,
  },
  closeIcon: {
    fontSize: 28,
    lineHeight: 30,
  },
  footer: {
    marginTop: 24,
  },
});
