import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { Button, ToastProvider, useToast } from '../src';

function ToastDemo() {
  const { showToast } = useToast();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12, maxWidth: 520 }}>
      <Button label="Default toast" onPress={() => showToast({ title: 'Changes saved', message: 'Your workspace is up to date.' })} />
      <Button label="Success" variant="secondary" onPress={() => showToast({ title: 'Report published', variant: 'success', position: 'top' })} />
      <Button label="Warning" variant="secondary" onPress={() => showToast({ title: 'Storage almost full', variant: 'warning' })} />
      <Button label="Error" variant="secondary" onPress={() => showToast({ title: 'Upload failed', message: 'Check your connection and try again.', variant: 'error', duration: 8000 })} />
    </View>
  );
}

function ToastStory() {
  return (
    <ToastProvider>
      <View style={{ minHeight: 320, alignItems: 'center', justifyContent: 'center' }}>
        <ToastDemo />
      </View>
    </ToastProvider>
  );
}

const meta = {
  title: 'Components/Toast',
  component: ToastStory,
} satisfies Meta<typeof ToastStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const VariantsAndPositions: Story = {};
