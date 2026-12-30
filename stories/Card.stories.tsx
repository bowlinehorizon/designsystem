import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Text, View } from 'react-native';
import { Badge, Button, Card, useTheme } from '../src';

const meta = {
  title: 'Components/Card',
  component: Card,
  args: { variant: 'elevated', padding: 'md' },
  argTypes: {
    variant: { control: 'select', options: ['elevated', 'outlined', 'filled'] },
    padding: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
  },
  decorators: [(Story) => <View style={{ width: '100%', maxWidth: 440 }}><Story /></View>],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

function CardContent() {
  const theme = useTheme();
  return (
    <View style={{ gap: 16 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={[theme.typography.heading, { color: theme.colors.textPrimary }]}>Weekly report</Text>
        <Badge label="New" variant="primary" size="sm" />
      </View>
      <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>
        Your workspace activity is ready. Review the latest changes and share the report with your team.
      </Text>
      <Button label="View report" variant="secondary" size="sm" />
    </View>
  );
}

export const Playground: Story = { render: (args) => <Card {...args}><CardContent /></Card> };

export const Variants: Story = {
  render: () => (
    <View style={{ width: '100%', maxWidth: 440, gap: 16 }}>
      <Card variant="elevated"><CardContent /></Card>
      <Card variant="outlined"><CardContent /></Card>
      <Card variant="filled"><CardContent /></Card>
    </View>
  ),
};
