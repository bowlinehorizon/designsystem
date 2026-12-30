import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { Image } from 'react-native';
import { ThemeProvider } from '../../theme';
import { Avatar } from './Avatar';

describe('Avatar', () => {
  it('derives initials and announces the status', () => {
    const { getByLabelText, getByText } = render(
      <ThemeProvider defaultMode="light">
        <Avatar name="Maya Chen" status="online" />
      </ThemeProvider>,
    );

    expect(getByText('MC')).toBeTruthy();
    expect(getByLabelText('Maya Chen, online')).toBeTruthy();
  });

  it('falls back to initials when an image fails', () => {
    const { UNSAFE_getByType, getByText } = render(
      <ThemeProvider defaultMode="light">
        <Avatar name="Maya Chen" source={{ uri: 'https://example.com/avatar.png' }} />
      </ThemeProvider>,
    );

    fireEvent(UNSAFE_getByType(Image), 'error');
    expect(getByText('MC')).toBeTruthy();
  });
});
