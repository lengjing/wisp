import React, { useState, useRef, useEffect } from 'react';
import './Tooltip.css';

interface TooltipProps {
  children: React.ReactNode;
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}

const Tooltip: React.FC<TooltipProps> = ({
  children,
  content,
  position = 'top',
  className = ''
}) => {
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipId = `tooltip-${Math.random().toString(36).substr(2, 9)}`;

  const showTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => setVisible(true), 500);
  };

  const hideTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setVisible(false);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const baseClasses = `vscode-tooltip vscode-tooltip--${position}`;
  const combinedClasses = `${baseClasses} ${className}`.trim();

  return (
    <div
      ref={triggerRef}
      className={combinedClasses}
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      aria-describedby={tooltipId}
      tabIndex={0}
      role="tooltip"
    >
      {children}
      {visible && (
        <div
          ref={tooltipRef}
          className="vscode-tooltip-content"
          id={tooltipId}
          role="tooltip"
          aria-hidden={!visible}
        >
          {content}
        </div>
      )}
    </div>
  );
};

export default Tooltip;
