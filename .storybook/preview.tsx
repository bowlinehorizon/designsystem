import React, { PropsWithChildren } from 'react';
import type { Preview } from '@storybook/react';
import { View } from 'react-native';
import { ThemeProvider, useTheme } from '../src';

function Canvas({ children }: PropsWithChildren) {
  const theme = useTheme();
  return (
    <View
      style={{
        flex: 1,
        minHeight: 420,
        padding: 24,
        backgroundColor: theme.colors.background,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <View style={{ width: '100%', maxWidth: 720, alignItems: 'center', gap: 16 }}>{children}</View>
    </View>
  );
}

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    controls: { expanded: true },
  },
  globalTypes: {
    theme: {
      description: 'Color theme',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const mode = context.globals.theme === 'dark' ? 'dark' : 'light';
      return (
        <ThemeProvider key={mode} defaultMode={mode}>
          <Canvas>
            <Story />
          </Canvas>
        </ThemeProvider>
      );
    },
  ],
};

export default preview;
