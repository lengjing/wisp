import React from 'react';

interface IconProps {
  children: React.ReactNode;
  width?: number;
  height?: number;
  className?: string;
}

const Icon: React.FC<IconProps> = ({
  children,
  width = 16,
  height = 16,
  className = ''
}) => {
  return (
    <div
      className={`vscode-icon ${className}`.trim()}
      style={{ width, height }}
    >
      {children}
    </div>
  );
};

export default Icon;
