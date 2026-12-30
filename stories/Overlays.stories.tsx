import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Text, View } from 'react-native';
import { BottomSheet, Button, Input, Modal, useTheme } from '../src';

function OverlayShowcase() {
  const theme = useTheme();
  const [modalVisible, setModalVisible] = useState(false);
  const [sheetVisible, setSheetVisible] = useState(false);

  return (
    <View style={{ alignItems: 'center', gap: 16 }}>
      <Text style={[theme.typography.heading, { color: theme.colors.textPrimary }]}>Overlays</Text>
      <Text style={[theme.typography.body, { color: theme.colors.textSecondary, textAlign: 'center' }]}>
        Dialogs für fokussierte Entscheidungen, Bottom Sheets für ergänzende Aktionen.
      </Text>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Button label="Open dialog" onPress={() => setModalVisible(true)} />
        <Button label="Open bottom sheet" variant="secondary" onPress={() => setSheetVisible(true)} />
      </View>
      <Modal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        title="Invite teammate"
        footer={
          <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 12 }}>
            <Button label="Cancel" variant="ghost" onPress={() => setModalVisible(false)} />
            <Button label="Send invite" onPress={() => setModalVisible(false)} />
          </View>
        }
      >
        <View style={{ gap: 16 }}>
          <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>
            Invite a teammate to collaborate in your Bowline Horizon workspace.
          </Text>
          <Input label="Email address" placeholder="teammate@company.com" autoCapitalize="none" />
        </View>
      </Modal>
      <BottomSheet
        visible={sheetVisible}
        onClose={() => setSheetVisible(false)}
        title="Project options"
        footer={<Button label="Done" fullWidth onPress={() => setSheetVisible(false)} />}
      >
        <View style={{ gap: 16 }}>
          {['Rename project', 'Duplicate project', 'Archive project'].map((option) => (
            <View key={option} style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: theme.colors.border }}>
              <Text style={[theme.typography.body, { color: theme.colors.textPrimary }]}>{option}</Text>
            </View>
          ))}
        </View>
      </BottomSheet>
    </View>
  );
}

const meta = {
  title: 'Components/Overlays',
  component: OverlayShowcase,
} satisfies Meta<typeof OverlayShowcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ModalAndBottomSheet: Story = {};
