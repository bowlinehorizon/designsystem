import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { Avatar } from '../src';

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  args: { name: 'Maya Chen', size: 'lg', status: 'online' },
  argTypes: {
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    status: { control: 'select', options: ['online', 'away', 'busy', 'offline'] },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const SizesAndStatuses: Story = {
  render: () => (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 20 }}>
      <Avatar name="Maya Chen" size="xs" />
      <Avatar name="Noah Williams" size="sm" status="away" />
      <Avatar name="Ada Lovelace" size="md" status="busy" />
      <Avatar name="Maya Chen" size="lg" status="online" />
      <Avatar name="Grace Hopper" size="xl" status="offline" />
    </View>
  ),
};
