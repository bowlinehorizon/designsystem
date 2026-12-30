import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { Input } from '../src';

const meta = {
  title: 'Components/Input',
  component: Input,
  args: {
    label: 'Email address',
    placeholder: 'name@company.com',
    helperText: 'We will never share your email.',
    editable: true,
  },
  decorators: [(Story) => <View style={{ width: '100%', maxWidth: 440 }}><Story /></View>],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Validation: Story = {
  args: {
    label: 'Work email',
    value: 'name@',
    errorText: 'Enter a complete email address.',
    helperText: undefined,
  },
};

export const Disabled: Story = {
  args: { label: 'Workspace', value: 'Bowline Horizon', editable: false, helperText: undefined },
};
