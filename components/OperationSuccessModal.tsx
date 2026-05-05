import React from 'react';
import { BaseStatusModal } from './BaseStatusModal';

interface OperationSuccessModalProps {
  visible: boolean;
  title: string;
  message: string;
  primaryLabel?: string;
  onClose: () => void;
  onRequestClose?: () => void;
}

export const OperationSuccessModal: React.FC<OperationSuccessModalProps> = ({
  visible,
  title,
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
      variant="success"
      primaryLabel={primaryLabel}
      onPrimary={onClose}
      onRequestClose={onRequestClose ?? onClose}
    />
  );
};
