import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, PressableProps, StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { useTheme } from '../../theme';

export type SwitchSize = 'sm' | 'md';

export interface SwitchProps extends Omit<PressableProps, 'onPress' | 'style' | 'children' | 'accessibilityRole' | 'accessibilityState'> {
  value: boolean;
  onValueChange: (value: boolean) => void;
  size?: SwitchSize;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Switch({ value, onValueChange, size = 'md', disabled = false, style, ...props }: SwitchProps) {
  const theme = useTheme();
  const reducedMotion = useReducedMotion();
  const position = useRef(new Animated.Value(value ? 1 : 0)).current;
  const dimensions = size === 'sm' ? { trackWidth: 44, trackHeight: 26, thumb: 20, travel: 18 } : { trackWidth: 52, trackHeight: 32, thumb: 26, travel: 20 };

  useEffect(() => {
    Animated.timing(position, {
      toValue: value ? 1 : 0,
      duration: reducedMotion ? 0 : 160,
      useNativeDriver: true,
    }).start();
  }, [position, reducedMotion, value]);

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
      disabled={disabled}
      onPress={() => onValueChange(!value)}
      style={[styles.base, { opacity: disabled ? 0.45 : 1 }, style]}
      {...props}
    >
      <Animated.View
        style={[
          styles.track,
          {
            width: dimensions.trackWidth,
            height: dimensions.trackHeight,
            padding: 3,
            borderRadius: theme.radii.full,
            backgroundColor: value ? theme.colors.primary : theme.colors.borderStrong,
          },
        ]}
      >
        <Animated.View
          style={[
            styles.thumb,
            {
              width: dimensions.thumb,
              height: dimensions.thumb,
              borderRadius: dimensions.thumb / 2,
              backgroundColor: theme.colors.surfaceElevated,
              transform: [
                {
                  translateX: position.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, dimensions.travel],
                  }),
                },
              ],
              ...theme.shadows.sm,
            },
          ]}
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
  },
  track: {
    justifyContent: 'center',
  },
  thumb: {
    backgroundColor: '#FFFFFF',
  },
});
