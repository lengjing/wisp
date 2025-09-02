import React from 'react';
import './Container.css';

interface ContainerProps {
  children: React.ReactNode;
  variant?: 'default' | 'flex' | 'grid';
  direction?: 'row' | 'column';
  className?: string;
  style?: React.CSSProperties;
}

const Container: React.FC<ContainerProps> = ({
  children,
  variant = 'default',
  direction = 'column',
  className = '',
  style
}) => {
  const baseClasses = `vs-container vs-container--${variant} vs-container--${direction}`;
  const combinedClasses = `${baseClasses} ${className}`.trim();

  return (
    <div className={combinedClasses} style={style}>
      {children}
    </div>
  );
};

export default Container;
