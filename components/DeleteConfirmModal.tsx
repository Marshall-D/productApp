import React from 'react';
import { BaseStatusModal } from './BaseStatusModal';

interface DeleteConfirmModalProps {
  visible: boolean;
  title?: string;
  message: string;
  onDelete: () => void;
  onCancel: () => void;
  onRequestClose?: () => void;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  visible,
  title = 'Delete Product',
  message,
  onDelete,
  onCancel,
  onRequestClose,
}) => {
  return (
    <BaseStatusModal
      visible={visible}
      title={title}
      message={message}
      variant="warning"
      primaryLabel="Delete"
      primaryTone="destructive"
      onPrimary={onDelete}
      secondaryLabel="Cancel"
      onSecondary={onCancel}
      onRequestClose={onRequestClose ?? onCancel}
    />
  );
};
