import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { ThemeProvider } from '../../theme';
import { Input } from './Input';

describe('Input', () => {
  it('uses its label as an accessible name and reports changes', () => {
    const onChangeText = jest.fn();
    const { getByLabelText } = render(
      <ThemeProvider defaultMode="light">
        <Input label="Email" onChangeText={onChangeText} />
      </ThemeProvider>,
    );

    const input = getByLabelText('Email');
    fireEvent.changeText(input, 'maya@example.com');
    expect(onChangeText).toHaveBeenCalledWith('maya@example.com');
  });

  it('announces validation feedback', () => {
    const { getByText } = render(
      <ThemeProvider defaultMode="light">
        <Input label="Email" errorText="Enter a valid email" />
      </ThemeProvider>,
    );

    expect(getByText('Enter a valid email').props.accessibilityLiveRegion).toBe('polite');
  });

  it('exposes the disabled state', () => {
    const { getByLabelText } = render(
      <ThemeProvider defaultMode="light">
        <Input label="Workspace" editable={false} />
      </ThemeProvider>,
    );

    expect(getByLabelText('Workspace').props.accessibilityState).toEqual({ disabled: true });
  });
});
