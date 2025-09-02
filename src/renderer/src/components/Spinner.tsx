import React from 'react';
import './Spinner.css';

interface SpinnerProps {
  size?: 'small' | 'medium' | 'large';
  className?: string;
  style?: React.CSSProperties;
}

const Spinner: React.FC<SpinnerProps> = ({
  size = 'medium',
  className = '',
  style
}) => {
  const baseClasses = `vs-spinner vs-spinner--${size}`;
  const combinedClasses = `${baseClasses} ${className}`.trim();

  return (
    <div className={combinedClasses} style={style} />
  );
};

export default Spinner;
