import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { Text } from 'react-native';
import { ThemeProvider, useTheme, useThemeMode } from './ThemeProvider';

function ThemeConsumer() {
  const theme = useTheme();
  const { resolvedMode, toggleMode } = useThemeMode();
  return (
    <>
      <Text testID="mode">{resolvedMode}</Text>
      <Text testID="background">{theme.colors.background}</Text>
      <Text accessibilityRole="button" onPress={toggleMode}>Toggle</Text>
    </>
  );
}

describe('ThemeProvider', () => {
  it('switches between light and dark tokens', () => {
    const { getByTestId, getByText } = render(
      <ThemeProvider defaultMode="light">
        <ThemeConsumer />
      </ThemeProvider>,
    );

    expect(getByTestId('mode')).toHaveTextContent('light');
    expect(getByTestId('background')).toHaveTextContent('#F6F6F8');
    fireEvent.press(getByText('Toggle'));
    expect(getByTestId('mode')).toHaveTextContent('dark');
    expect(getByTestId('background')).toHaveTextContent('#0B0B0F');
  });

  it('requires a provider', () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
    try {
      expect(() => render(<ThemeConsumer />)).toThrow('useTheme must be used within a ThemeProvider');
    } finally {
      consoleError.mockRestore();
    }
  });
});
