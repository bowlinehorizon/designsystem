import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { Avatar, Card, Skeleton, useTheme } from '../src';

function SkeletonCard() {
  const theme = useTheme();
  return (
    <Card variant="outlined" style={{ width: '100%', maxWidth: 440 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
        <Skeleton variant="circular" width={52} height={52} />
        <View style={{ flex: 1, gap: 8 }}>
          <Skeleton width="55%" height={18} />
          <Skeleton width="35%" height={13} />
        </View>
      </View>
      <View style={{ gap: 10, marginTop: 24 }}>
        <Skeleton height={14} />
        <Skeleton height={14} />
        <Skeleton width="72%" height={14} />
      </View>
      <Skeleton width={120} height={40} borderRadius={theme.radii.lg} style={{ marginTop: 24 }} />
    </Card>
  );
}

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  args: { width: 240, height: 16, variant: 'text' },
  argTypes: { variant: { control: 'radio', options: ['text', 'circular', 'rectangular'] } },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const ContentPlaceholder: Story = { render: () => <SkeletonCard /> };
export const WithAvatar: Story = { render: () => <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}><Avatar name="Maya Chen" size="lg" /><SkeletonCard /></View> };
