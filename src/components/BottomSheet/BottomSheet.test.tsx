import React from 'react';
import { act, fireEvent, render } from '@testing-library/react-native';
import { Text } from 'react-native';
import { ThemeProvider } from '../../theme';
import { BottomSheet } from './BottomSheet';

describe('BottomSheet', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => {
    act(() => jest.runOnlyPendingTimers());
    jest.useRealTimers();
  });

  it('shows its content and requests close', () => {
    const onClose = jest.fn();
    const { getByText, getByTestId } = render(
      <ThemeProvider defaultMode="light">
        <BottomSheet visible onClose={onClose} title="Project options">
          <Text>Sheet content</Text>
        </BottomSheet>
      </ThemeProvider>,
    );

    expect(getByText('Project options')).toBeTruthy();
    expect(getByText('Sheet content')).toBeTruthy();
    fireEvent.press(getByTestId('design-system-bottom-sheet-close'));
    fireEvent.press(getByTestId('design-system-bottom-sheet-backdrop', { includeHiddenElements: true }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('keeps the sheet open when backdrop dismissal is disabled', () => {
    const onClose = jest.fn();
    const { getByTestId } = render(
      <ThemeProvider defaultMode="light">
        <BottomSheet visible onClose={onClose} dismissOnBackdrop={false} />
      </ThemeProvider>,
    );

    fireEvent.press(getByTestId('design-system-bottom-sheet-backdrop', { includeHiddenElements: true }));
    expect(onClose).not.toHaveBeenCalled();
  });
});
