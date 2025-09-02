import React from 'react';
import './Text.css';

interface TextProps {
  children: React.ReactNode;
  variant?: 'heading' | 'subheading' | 'body' | 'caption' | 'small';
  className?: string;
  style?: React.CSSProperties;
}

const Text: React.FC<TextProps> = ({
  children,
  variant = 'body',
  className = '',
  style
}) => {
  const baseClasses = `vscode-text vscode-text--${variant}`;
  const combinedClasses = `${baseClasses} ${className}`.trim();

  return (
    <span className={combinedClasses} style={style}>
      {children}
    </span>
  );
};

export default Text;
