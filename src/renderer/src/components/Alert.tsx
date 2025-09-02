import React from 'react';
import Button from './Button';
import Text from './Text';
import './Alert.css';

interface AlertProps {
  children: React.ReactNode;
  variant?: 'info' | 'success' | 'warning' | 'error';
  closable?: boolean;
  onClose?: () => void;
  className?: string;
}

const Alert: React.FC<AlertProps> = ({
  children,
  variant = 'info',
  closable = false,
  onClose,
  className = ''
}) => {
  const baseClasses = `vscode-alert vscode-alert--${variant}`;
  const combinedClasses = `${baseClasses} ${className}`.trim();

  return (
    <div className={combinedClasses} role="alert">
      <div className="vscode-alert-content">
        <Text variant="body">{children}</Text>
      </div>
      {closable && onClose && (
        <Button
          variant="icon"
          className="vscode-alert-close"
          onClick={onClose}
          aria-label="Close alert"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8.707 8l3.647-3.646-.707-.708L8 7.293 4.354 3.646l-.708.708L7.293 8l-3.647 3.646.708.708L8.707 8z"/>
          </svg>
        </Button>
      )}
    </div>
  );
};

export default Alert;
