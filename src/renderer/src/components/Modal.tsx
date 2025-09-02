import React, { useEffect, useRef } from 'react';
import Button from './Button';
import Card from './Card';
import Text from './Text';
import './Modal.css';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  actions,
  className = ''
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const titleId = `modal-title-${Math.random().toString(36).substr(2, 9)}`;

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';

      // Focus the modal when it opens
      setTimeout(() => {
        if (modalRef.current) {
          modalRef.current.focus();
        }
      }, 0);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const baseClasses = `vscode-modal`;
  const combinedClasses = `${baseClasses} ${className}`.trim();

  return (
    <div
      className={combinedClasses}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div className="vscode-modal-overlay" />
      <Card
        ref={modalRef}
        className="vscode-modal-content"
        variant="elevated"
        tabIndex={-1}
      >
        <div className="vscode-modal-header">
          <Text variant="subheading" id={titleId}>{title}</Text>
          <Button
            variant="icon"
            className="vscode-modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8.707 8l3.647-3.646-.707-.708L8 7.293 4.354 3.646l-.708.708L7.293 8l-3.647 3.646.708.708L8.707 8z"/>
            </svg>
          </Button>
        </div>
        <div className="vscode-modal-body">
          {children}
        </div>
        {actions && (
          <div className="vscode-modal-footer">
            {actions}
          </div>
        )}
      </Card>
    </div>
  );
};

export default Modal;
