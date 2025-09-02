import React from 'react';
import './Divider.css';

interface DividerProps {
  variant?: 'horizontal' | 'vertical';
  className?: string;
  style?: React.CSSProperties;
}

const Divider: React.FC<DividerProps> = ({ 
  variant = 'horizontal', 
  className = '', 
  style 
}) => {
  const baseClasses = `vscode-divider vscode-divider--${variant}`;
  const combinedClasses = `${baseClasses} ${className}`.trim();

  return (
    <div className={combinedClasses} style={style} />
  );
};

export default Divider;