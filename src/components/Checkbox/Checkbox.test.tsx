import React from 'react';
import { StyleSheet } from 'react-native';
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

  it('leaves alignment in the parent layout to the parent', () => {
    const { getByRole } = render(
      <ThemeProvider defaultMode="light">
        <Checkbox checked={false} onCheckedChange={() => {}} label="Accept terms" />
      </ThemeProvider>,
    );

    const pressable = getByRole('checkbox');
    const rawStyle = pressable.props.style;
    const resolved = typeof rawStyle === 'function' ? rawStyle({ pressed: false }) : rawStyle;
    const style = StyleSheet.flatten(resolved);
    // Kein erzwungenes alignSelf nach aussen – der Parent entscheidet.
    expect(style.alignSelf).toBeUndefined();
    // Interne Ausrichtung Box <-> eigenes Label bleibt erhalten.
    expect(style.alignItems).toBe('flex-start');
  });
});
