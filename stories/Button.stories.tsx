import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Text, View } from 'react-native';
import { Button, useTheme } from '../src';

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { label: 'Continue', variant: 'primary', size: 'md', disabled: false, loading: false, fullWidth: false },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'radio', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => {
    const theme = useTheme();
    return (
      <View style={{ gap: 16, alignItems: 'center' }}>
        <Text style={[theme.typography.heading, { color: theme.colors.textPrimary }]}>Button variants</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>
          <Button label="Primary" />
          <Button label="Secondary" variant="secondary" />
          <Button label="Ghost" variant="ghost" />
          <Button label="Delete" variant="danger" />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Button label="Small" size="sm" />
          <Button label="Medium" size="md" />
          <Button label="Large" size="lg" />
        </View>
        <Button label="Saving changes" loading />
        <Button label="Unavailable" disabled />
      </View>
    );
  },
};
