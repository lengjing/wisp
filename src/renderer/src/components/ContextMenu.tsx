import React, { useEffect, useRef } from 'react';
import './ContextMenu.css';

interface ContextMenuOption {
  label: string;
  action: () => void;
  disabled?: boolean;
  separator?: boolean;
}

interface ContextMenuProps {
  x: number;
  y: number;
  options: ContextMenuOption[];
  onClose: () => void;
}

const ContextMenu: React.FC<ContextMenuProps> = ({ x, y, options, onClose }) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  const handleOptionClick = (option: ContextMenuOption) => {
    if (!option.disabled && !option.separator) {
      option.action();
      onClose();
    }
  };

  return (
    <div
      className="vs-context-menu"
      ref={menuRef}
      style={{
        position: 'fixed',
        top: y,
        left: x,
        zIndex: 1000
      }}
    >
      {options.map((option, index) => (
        option.separator ? (
          <div key={index} className="vs-context-menu__divider" />
        ) : (
          <div
            key={index}
            className={`vs-context-menu__item ${option.disabled ? 'disabled' : ''}`}
            onClick={() => handleOptionClick(option)}
            role={option.disabled ? 'menuitem' : 'menuitem'}
            aria-disabled={option.disabled}
            tabIndex={option.disabled ? -1 : 0}
          >
            {option.label}
          </div>
        )
      ))}
    </div>
  );
};

export default ContextMenu;
