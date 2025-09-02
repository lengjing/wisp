import React from 'react';
import './Input.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: 'default' | 'textarea';
  className?: string;
}

const Input: React.FC<InputProps> = ({
  variant = 'default',
  className = '',
  ...props
}) => {
  const baseClasses = `vscode-input vscode-input--${variant}`;
  const combinedClasses = `${baseClasses} ${className}`.trim();

  if (variant === 'textarea') {
    return (
      <textarea
        className={combinedClasses}
        {...props as React.TextareaHTMLAttributes<HTMLTextAreaElement>}
      />
    );
  }

  return (
    <input
      className={combinedClasses}
      {...props}
    />
  );
};

export default Input;
