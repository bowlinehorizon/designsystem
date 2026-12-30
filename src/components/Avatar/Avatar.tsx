import React, { useEffect, useState } from 'react';
import { Image, ImageSourcePropType, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useTheme } from '../../theme';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarStatus = 'online' | 'away' | 'busy' | 'offline';

export interface AvatarProps {
  name: string;
  source?: ImageSourcePropType;
  size?: AvatarSize;
  status?: AvatarStatus;
  style?: StyleProp<ViewStyle>;
}

const dimensions: Record<AvatarSize, number> = { xs: 24, sm: 32, md: 40, lg: 52, xl: 64 };

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
}

export function Avatar({ name, source, size = 'md', status, style }: AvatarProps) {
  const theme = useTheme();
  const [imageFailed, setImageFailed] = useState(false);
  const dimension = dimensions[size];

  useEffect(() => setImageFailed(false), [source]);

  const statusColor = {
    online: theme.colors.success,
    away: theme.colors.onWarningSoft,
    busy: theme.colors.error,
    offline: theme.colors.textMuted,
  }[status ?? 'offline'];

  return (
    <View
      accessible
      accessibilityLabel={`${name}${status ? `, ${status}` : ''}`}
      style={[{ width: dimension, height: dimension }, style]}
    >
      <View
        style={[
          styles.base,
          {
            width: dimension,
            height: dimension,
            borderRadius: dimension / 2,
            backgroundColor: theme.colors.primarySoft,
          },
        ]}
      >
        {source && !imageFailed ? (
          <Image
            source={source}
            onError={() => setImageFailed(true)}
            style={{ width: dimension, height: dimension, borderRadius: dimension / 2 }}
          />
        ) : (
          <Text
            style={[
              theme.typography.label,
              {
                color: theme.colors.onPrimarySoft,
                fontSize: Math.max(10, dimension * 0.34),
                lineHeight: Math.max(14, dimension * 0.42),
              },
            ]}
          >
            {getInitials(name) || '?'}
          </Text>
        )}
      </View>
      {status ? (
        <View
          style={[
            styles.status,
            {
              width: Math.max(8, dimension * 0.24),
              height: Math.max(8, dimension * 0.24),
              borderRadius: dimension,
              borderWidth: Math.max(2, dimension * 0.045),
              backgroundColor: statusColor,
              borderColor: theme.colors.surface,
            },
          ]}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  status: {
    position: 'absolute',
    right: 0,
    bottom: 0,
  },
});
