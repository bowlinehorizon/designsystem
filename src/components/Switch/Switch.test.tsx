import React from 'react';
import { act, fireEvent, render } from '@testing-library/react-native';
import { ThemeProvider } from '../../theme';
import { Switch } from './Switch';

describe('Switch', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => {
    act(() => jest.runOnlyPendingTimers());
    jest.useRealTimers();
  });

  it('toggles its value and exposes checked state', () => {
    const onValueChange = jest.fn();
    const { getByRole } = render(
      <ThemeProvider defaultMode="light">
        <Switch value={false} onValueChange={onValueChange} accessibilityLabel="Notifications" />
      </ThemeProvider>,
    );

    const control = getByRole('switch');
    expect(control.props.accessibilityState).toEqual({ checked: false, disabled: false });
    fireEvent.press(control);
    expect(onValueChange).toHaveBeenCalledWith(true);
  });

  it('cannot be changed while disabled', () => {
    const onValueChange = jest.fn();
    const { getByRole } = render(
      <ThemeProvider defaultMode="light">
        <Switch value disabled onValueChange={onValueChange} />
      </ThemeProvider>,
    );

    fireEvent.press(getByRole('switch'));
    expect(onValueChange).not.toHaveBeenCalled();
  });
});
