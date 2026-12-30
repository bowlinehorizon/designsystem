import React from 'react';
import { render } from '@testing-library/react-native';
import { ThemeProvider } from '../../theme';
import { ProgressBar } from './ProgressBar';

describe('ProgressBar', () => {
  it('clamps values and exposes an accessible percentage', () => {
    const { getByRole, rerender } = render(
      <ThemeProvider defaultMode="light">
        <ProgressBar value={1.4} accessibilityLabel="Project progress" />
      </ThemeProvider>,
    );

    expect(getByRole('progressbar')).toHaveAccessibilityValue({ min: 0, max: 100, now: 100 });

    rerender(
      <ThemeProvider defaultMode="light">
        <ProgressBar value={-0.2} accessibilityLabel="Project progress" />
      </ThemeProvider>,
    );
    expect(getByRole('progressbar')).toHaveAccessibilityValue({ min: 0, max: 100, now: 0 });
  });
});
