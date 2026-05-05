import React from 'react';
import { BaseStatusModal } from './BaseStatusModal';

interface ValidationModalProps {
  visible: boolean;
  title?: string;
  message: string;
  primaryLabel?: string;
  onClose: () => void;
  onRequestClose?: () => void;
}

export const ValidationModal: React.FC<ValidationModalProps> = ({
  visible,
  title = 'Validation Error',
  message,
  primaryLabel = 'OK',
  onClose,
  onRequestClose,
}) => {
  return (
    <BaseStatusModal
      visible={visible}
      title={title}
      message={message}
      variant="info"
      primaryLabel={primaryLabel}
      onPrimary={onClose}
      onRequestClose={onRequestClose ?? onClose}
    />
  );
};
