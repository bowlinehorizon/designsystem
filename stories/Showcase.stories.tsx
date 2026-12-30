import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ScrollView, Text, View } from 'react-native';
import { Avatar, Badge, Button, Card, Divider, ProgressBar, Switch, useTheme, useThemeMode } from '../src';

function Dashboard() {
  const theme = useTheme();
  const { resolvedMode, toggleMode } = useThemeMode();
  const [notifications, setNotifications] = useState(true);

  return (
    <ScrollView style={{ width: '100%' }} contentContainerStyle={{ paddingBottom: 32 }}>
      <View style={{ width: '100%', maxWidth: 960, alignSelf: 'center', gap: 24 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ width: 40, height: 40, borderRadius: theme.radii.md, backgroundColor: theme.colors.primary, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={[theme.typography.heading, { color: theme.colors.onPrimary }]}>B</Text>
            </View>
            <View>
              <Text style={[theme.typography.bodyStrong, { color: theme.colors.textPrimary }]}>Bowline Horizon</Text>
              <Text style={[theme.typography.caption, { color: theme.colors.textMuted }]}>Workspace overview</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Button label={resolvedMode === 'dark' ? 'Light' : 'Dark'} variant="ghost" size="sm" onPress={toggleMode} />
            <Avatar name="Maya Chen" status="online" />
          </View>
        </View>
        <View>
          <Text style={[theme.typography.display, { color: theme.colors.textPrimary }]}>Good morning, Maya.</Text>
          <Text style={[theme.typography.body, { color: theme.colors.textSecondary, marginTop: 8 }]}>
            Here is what is happening across your projects today.
          </Text>
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
          {[
            ['Active projects', '12', '+2 this month', 'primary'],
            ['Tasks completed', '148', '+18% this week', 'success'],
            ['Hours saved', '36.5', '+4.2 this week', 'info'],
          ].map(([label, value, detail, variant]) => (
            <Card key={label} style={{ flex: 1, minWidth: 220 }}>
              <View style={{ gap: 12 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={[theme.typography.label, { color: theme.colors.textSecondary }]}>{label}</Text>
                  <Badge label="Live" variant={variant as 'primary' | 'success' | 'info'} size="sm" dot />
                </View>
                <Text style={[theme.typography.display, { color: theme.colors.textPrimary }]}>{value}</Text>
                <Text style={[theme.typography.caption, { color: theme.colors.textMuted }]}>{detail}</Text>
              </View>
            </Card>
          ))}
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
          <Card style={{ flex: 2, minWidth: 300 }}>
            <View style={{ gap: 20 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={[theme.typography.heading, { color: theme.colors.textPrimary }]}>Project progress</Text>
                <Button label="View all" variant="ghost" size="sm" />
              </View>
              {[
                ['Mobile redesign', '82%', 0.82, theme.colors.primary],
                ['Design system', '64%', 0.64, theme.colors.success],
                ['Customer portal', '38%', 0.38, theme.colors.info],
              ].map(([name, value, progress, color], index) => (
                <View key={name as string}>
                  {index > 0 ? <Divider style={{ marginBottom: 20 }} /> : null}
                  <View style={{ gap: 10 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                      <Text style={[theme.typography.bodyStrong, { color: theme.colors.textPrimary }]}>{name}</Text>
                      <Text style={[theme.typography.caption, { color: theme.colors.textMuted }]}>{value}</Text>
                    </View>
                    <ProgressBar value={progress as number} color={color as string} />
                  </View>
                </View>
              ))}
            </View>
          </Card>
          <Card style={{ flex: 1, minWidth: 260 }}>
            <View style={{ gap: 20 }}>
              <Text style={[theme.typography.heading, { color: theme.colors.textPrimary }]}>Preferences</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <View style={{ flex: 1 }}>
                  <Text style={[theme.typography.bodyStrong, { color: theme.colors.textPrimary, fontSize: 15 }]}>Notifications</Text>
                  <Text style={[theme.typography.caption, { color: theme.colors.textMuted }]}>Project updates and mentions</Text>
                </View>
                <Switch value={notifications} onValueChange={setNotifications} size="sm" accessibilityLabel="Notifications" />
              </View>
              <Divider />
              <Button label="Open settings" variant="secondary" fullWidth />
            </View>
          </Card>
        </View>
      </View>
    </ScrollView>
  );
}

const meta = {
  title: 'Showcase/Dashboard',
  component: Dashboard,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Dashboard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SoftMinimalIris: Story = {};
