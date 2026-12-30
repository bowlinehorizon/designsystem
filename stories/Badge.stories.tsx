import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { Badge } from '../src';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  args: { label: 'In review', variant: 'primary', size: 'md', dot: true },
  argTypes: {
    variant: { control: 'select', options: ['neutral', 'primary', 'success', 'warning', 'error', 'info'] },
    size: { control: 'radio', options: ['sm', 'md'] },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12, maxWidth: 520 }}>
      <Badge label="Neutral" variant="neutral" />
      <Badge label="Primary" variant="primary" dot />
      <Badge label="Published" variant="success" dot />
      <Badge label="Pending" variant="warning" dot />
      <Badge label="Failed" variant="error" dot />
      <Badge label="Information" variant="info" dot />
    </View>
  ),
};
