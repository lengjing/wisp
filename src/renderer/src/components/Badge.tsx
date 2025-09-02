import React from 'react';
import './Badge.css';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  className?: string;
  style?: React.CSSProperties;
}

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  className = '',
  style
}) => {
  const baseClasses = `vscode-badge vscode-badge--${variant}`;
  const combinedClasses = `${baseClasses} ${className}`.trim();

  return (
    <span className={combinedClasses} style={style}>
      {children}
    </span>
  );
};

export default Badge;
