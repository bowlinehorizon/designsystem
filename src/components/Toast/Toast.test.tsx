import React from 'react';
import { act, fireEvent, render } from '@testing-library/react-native';
import { ThemeProvider } from '../../theme';
import { Button } from '../Button';
import { ToastProvider, useToast } from './Toast';

function ToastConsumer() {
  const { showToast } = useToast();
  return <Button label="Notify" onPress={() => showToast({ title: 'Changes saved', duration: 1000 })} />;
}

describe('Toast', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => {
    act(() => jest.runOnlyPendingTimers());
    jest.useRealTimers();
  });

  it('shows and automatically dismisses feedback', () => {
    const { getByText, queryByText } = render(
      <ThemeProvider defaultMode="light">
        <ToastProvider>
          <ToastConsumer />
        </ToastProvider>
      </ThemeProvider>,
    );

    fireEvent.press(getByText('Notify'));
    expect(getByText('Changes saved')).toBeTruthy();
    act(() => jest.advanceTimersByTime(1100));
    expect(queryByText('Changes saved')).toBeNull();
  });

  it('can be dismissed manually', () => {
    const { getByText, getByLabelText, queryByText } = render(
      <ThemeProvider defaultMode="light">
        <ToastProvider>
          <ToastConsumer />
        </ToastProvider>
      </ThemeProvider>,
    );

    fireEvent.press(getByText('Notify'));
    fireEvent.press(getByLabelText('Dismiss notification'));
    expect(queryByText('Changes saved')).toBeNull();
  });
});
