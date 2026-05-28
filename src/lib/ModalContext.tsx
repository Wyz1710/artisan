import { createContext, useContext, useState, ReactNode } from 'react';
import { Modal, ModalType } from '../app/components/Modal';

interface ModalOptions {
  title?: string;
  message: string;
  type?: ModalType;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  showCancel?: boolean;
}

interface ModalContextType {
  showModal: (options: ModalOptions) => void;
  showSuccess: (message: string, title?: string) => void;
  showError: (message: string, title?: string) => void;
  showWarning: (message: string, title?: string) => void;
  showInfo: (message: string, title?: string) => void;
  showConfirm: (message: string, onConfirm: () => void, title?: string) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [modalOptions, setModalOptions] = useState<ModalOptions>({
    message: '',
    type: 'info',
  });

  const showModal = (options: ModalOptions) => {
    setModalOptions(options);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const showSuccess = (message: string, title?: string) => {
    showModal({
      message,
      title: title || 'Success',
      type: 'success',
      confirmText: 'Great!',
    });
  };

  const showError = (message: string, title?: string) => {
    showModal({
      message,
      title: title || 'Error',
      type: 'error',
      confirmText: 'OK',
    });
  };

  const showWarning = (message: string, title?: string) => {
    showModal({
      message,
      title: title || 'Warning',
      type: 'warning',
      confirmText: 'OK',
    });
  };

  const showInfo = (message: string, title?: string) => {
    showModal({
      message,
      title: title || 'Information',
      type: 'info',
      confirmText: 'Got it',
    });
  };

  const showConfirm = (message: string, onConfirm: () => void, title?: string) => {
    showModal({
      message,
      title: title || 'Confirm',
      type: 'warning',
      confirmText: 'Confirm',
      cancelText: 'Cancel',
      showCancel: true,
      onConfirm,
    });
  };

  return (
    <ModalContext.Provider
      value={{
        showModal,
        showSuccess,
        showError,
        showWarning,
        showInfo,
        showConfirm,
        closeModal,
      }}
    >
      {children}
      <Modal
        isOpen={isOpen}
        onClose={closeModal}
        {...modalOptions}
      />
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
}
