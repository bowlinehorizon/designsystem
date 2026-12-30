import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Text, View } from 'react-native';
import { Checkbox, Divider, Switch, useTheme } from '../src';

function SelectionShowcase() {
  const theme = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [compact, setCompact] = useState(false);
  const [accepted, setAccepted] = useState(true);
  const [updates, setUpdates] = useState(false);

  return (
    <View style={{ width: '100%', maxWidth: 440, gap: 20 }}>
      <Text style={[theme.typography.heading, { color: theme.colors.textPrimary }]}>Preferences</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <View style={{ flex: 1 }}>
          <Text style={[theme.typography.bodyStrong, { color: theme.colors.textPrimary }]}>Push notifications</Text>
          <Text style={[theme.typography.caption, { color: theme.colors.textMuted }]}>Receive a notification when someone mentions you.</Text>
        </View>
        <Switch value={notifications} onValueChange={setNotifications} accessibilityLabel="Push notifications" />
      </View>
      <Divider />
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text style={[theme.typography.body, { color: theme.colors.textPrimary }]}>Compact mode</Text>
        <Switch value={compact} onValueChange={setCompact} size="sm" accessibilityLabel="Compact mode" />
      </View>
      <Divider />
      <Checkbox
        checked={accepted}
        onCheckedChange={setAccepted}
        label="Accept terms"
        description="I agree to the workspace terms and privacy policy."
      />
      <Checkbox checked={updates} onCheckedChange={setUpdates} label="Send me product updates" />
      <Checkbox checked={false} onCheckedChange={() => {}} indeterminate label="Select all projects" />
    </View>
  );
}

const meta = {
  title: 'Components/Selection controls',
  component: SelectionShowcase,
} satisfies Meta<typeof SelectionShowcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SwitchCheckboxAndDivider: Story = {};
