import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { ThemeProvider } from '../../theme';
import { Button } from './Button';

describe('Button', () => {
  it('handles presses and exposes its accessibility role', () => {
    const onPress = jest.fn();
    const { getByRole, getByText } = render(
      <ThemeProvider defaultMode="light">
        <Button label="Save changes" onPress={onPress} />
      </ThemeProvider>,
    );

    fireEvent.press(getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(getByText('Save changes')).toBeTruthy();
  });

  it('does not handle presses while loading or disabled', () => {
    const onPress = jest.fn();
    const { getByRole, rerender } = render(
      <ThemeProvider defaultMode="light">
        <Button label="Save" loading onPress={onPress} />
      </ThemeProvider>,
    );

    expect(getByRole('button').props.accessibilityState).toMatchObject({ busy: true, disabled: true });
    fireEvent.press(getByRole('button'));
    expect(onPress).not.toHaveBeenCalled();

    rerender(
      <ThemeProvider defaultMode="light">
        <Button label="Save" disabled onPress={onPress} />
      </ThemeProvider>,
    );
    expect(getByRole('button').props.accessibilityState).toMatchObject({ disabled: true });
  });
});
