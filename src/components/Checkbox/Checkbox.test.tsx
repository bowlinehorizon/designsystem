import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { ThemeProvider } from '../../theme';
import { Checkbox } from './Checkbox';

describe('Checkbox', () => {
  it('supports checked and indeterminate states', () => {
    const onCheckedChange = jest.fn();
    const { getByRole, rerender } = render(
      <ThemeProvider defaultMode="light">
        <Checkbox checked={false} onCheckedChange={onCheckedChange} label="Accept terms" />
      </ThemeProvider>,
    );

    fireEvent.press(getByRole('checkbox'));
    expect(onCheckedChange).toHaveBeenCalledWith(true);

    rerender(
      <ThemeProvider defaultMode="light">
        <Checkbox checked={false} indeterminate onCheckedChange={onCheckedChange} label="Accept terms" />
      </ThemeProvider>,
    );
    expect(getByRole('checkbox').props.accessibilityState).toEqual({ checked: 'mixed', disabled: false });
  });
});
