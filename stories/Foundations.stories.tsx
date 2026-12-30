import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ScrollView, Text, View } from 'react-native';
import { useTheme } from '../src';

function Foundations() {
  const theme = useTheme();
  const colors = [
    ['Background', theme.colors.background],
    ['Surface', theme.colors.surface],
    ['Primary', theme.colors.primary],
    ['Primary soft', theme.colors.primarySoft],
    ['Text', theme.colors.textPrimary],
    ['Muted text', theme.colors.textMuted],
    ['Border', theme.colors.border],
    ['Success', theme.colors.success],
    ['Warning', theme.colors.warning],
    ['Error', theme.colors.error],
    ['Info', theme.colors.info],
  ];

  return (
    <ScrollView style={{ width: '100%' }} contentContainerStyle={{ gap: 24, paddingBottom: 24 }}>
      <View style={{ gap: 12 }}>
        <Text style={[theme.typography.title, { color: theme.colors.textPrimary }]}>Iris Foundations</Text>
        <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>
          Soft Minimal: klare Neutraltöne, ein fokussierter Akzent und konsistente Abstände auf einem 4-pixel-Raster.
        </Text>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {colors.map(([name, color]) => (
          <View key={name} style={{ width: 150, gap: 8 }}>
            <View
              style={{
                height: 72,
                borderRadius: theme.radii.lg,
                backgroundColor: color,
                borderWidth: 1,
                borderColor: theme.colors.border,
              }}
            />
            <Text style={[theme.typography.caption, { color: theme.colors.textPrimary }]}>{name}</Text>
            <Text style={[theme.typography.caption, { color: theme.colors.textMuted }]}>{color}</Text>
          </View>
        ))}
      </View>
      <View style={{ gap: 12 }}>
        <Text style={[theme.typography.display, { color: theme.colors.textPrimary }]}>Display 34</Text>
        <Text style={[theme.typography.title, { color: theme.colors.textPrimary }]}>Title 24</Text>
        <Text style={[theme.typography.heading, { color: theme.colors.textPrimary }]}>Heading 20</Text>
        <Text style={[theme.typography.body, { color: theme.colors.textPrimary }]}>
          Body 16 – angenehme Lesbarkeit mit großzügiger Zeilenhöhe.
        </Text>
        <Text style={[theme.typography.caption, { color: theme.colors.textMuted }]}>Caption 13 – unterstützende Information</Text>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 16 }}>
        {[4, 8, 16, 24, 32, 48].map((size) => (
          <View key={size} style={{ alignItems: 'center', gap: 8 }}>
            <View style={{ width: size, height: size, borderRadius: 8, backgroundColor: theme.colors.primary }} />
            <Text style={[theme.typography.caption, { color: theme.colors.textMuted }]}>{size}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const meta = {
  title: 'Foundations/Tokens',
  component: Foundations,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Foundations>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LightAndDark: Story = {};
