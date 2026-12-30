import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { Text } from 'react-native';
import { ThemeProvider } from '../../theme';
import { Modal } from './Modal';

describe('Modal', () => {
  it('shows its content and requests close from the close button and backdrop', () => {
    const onClose = jest.fn();
    const { getByText, getByTestId } = render(
      <ThemeProvider defaultMode="light">
        <Modal visible onClose={onClose} title="Invite teammate">
          <Text>Dialog content</Text>
        </Modal>
      </ThemeProvider>,
    );

    expect(getByText('Invite teammate')).toBeTruthy();
    expect(getByText('Dialog content')).toBeTruthy();
    fireEvent.press(getByTestId('design-system-modal-close'));
    fireEvent.press(getByTestId('design-system-modal-backdrop', { includeHiddenElements: true }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('does not close from the backdrop when disabled', () => {
    const onClose = jest.fn();
    const { getByTestId } = render(
      <ThemeProvider defaultMode="light">
        <Modal visible onClose={onClose} closeOnBackdrop={false} showCloseButton={false} />
      </ThemeProvider>,
    );

    fireEvent.press(getByTestId('design-system-modal-backdrop', { includeHiddenElements: true }));
    expect(onClose).not.toHaveBeenCalled();
  });
});
