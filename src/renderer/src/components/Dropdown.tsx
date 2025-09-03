import React, { useState, useRef, useEffect } from 'react';
import { ChevronDownIcon } from './icons/Icons';
import './Dropdown.css';

interface DropdownOption {
  value: string;
  label: string;
  shortcut?: string;
}

interface DropdownProps {
  options: DropdownOption[];
  selectedValue: string;
  onSelect: (value: string) => void;
  placeholder?: string;
  showConfigureOption?: boolean;
  onConfigureClick?: () => void;
  className?: string;
}

const Dropdown: React.FC<DropdownProps> = ({
  options,
  selectedValue,
  onSelect,
  placeholder = 'Select an option',
  showConfigureOption = false,
  onConfigureClick,
  className = ''
}) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<HTMLDivElement[]>([]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Focus management
  useEffect(() => {
    if (showDropdown && optionRefs.current[0]) {
      optionRefs.current[0].focus();
    }
  }, [showDropdown]);

  // Handle keyboard navigation
  useEffect(() => {
    if (!showDropdown) return;

    const handleDropdownKeyDown = (event: KeyboardEvent) => {
      // Close dropdown with Escape
      if (event.key === 'Escape') {
        setShowDropdown(false);
        if (dropdownRef.current) {
          dropdownRef.current.focus();
        }
        return;
      }

      // Navigate options with arrow keys
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const currentIndex = optionRefs.current.findIndex(
          (ref) => ref === document.activeElement
        );

        let nextIndex;
        if (event.key === 'ArrowDown') {
          nextIndex = currentIndex < optionRefs.current.length - 1 ? currentIndex + 1 : 0;
        } else {
          nextIndex = currentIndex > 0 ? currentIndex - 1 : optionRefs.current.length - 1;
        }

        optionRefs.current[nextIndex]?.focus();
      }
    };

    document.addEventListener('keydown', handleDropdownKeyDown);
    return () => {
      document.removeEventListener('keydown', handleDropdownKeyDown);
    };
  }, [showDropdown]);

  const handleSelect = (value: string) => {
    onSelect(value);
    setShowDropdown(false);
    if (dropdownRef.current) {
      dropdownRef.current.focus();
    }
  };

  const selectedOption = options.find(option => option.value === selectedValue);

  // Handle key down on the main dropdown button
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setShowDropdown(!showDropdown);
    } else if (e.key === 'ArrowDown' && showDropdown) {
      e.preventDefault();
      if (optionRefs.current[0]) {
        optionRefs.current[0].focus();
      }
    }
  };

  // Handle option key down
  const handleOptionKeyDown = (e: React.KeyboardEvent, value: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      handleSelect(value);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setShowDropdown(false);
      dropdownRef.current?.focus();
    }
  };

  return (
    <div
      className={`vs-dropdown ${className}`}
      onClick={() => setShowDropdown(!showDropdown)}
      ref={dropdownRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={`Current selection: ${selectedOption?.label || placeholder}. Click to change selection.`}
      role="button"
      aria-expanded={showDropdown}
    >
      <span className="vs-dropdown__label">{selectedOption?.label || placeholder}</span>
      <ChevronDownIcon width={12} height={12} className="vs-dropdown__icon" />
      {showDropdown && (
        <div className="vs-dropdown__menu" role="menu">
          {options.map((option, index) => (
            <div
              key={option.value}
              ref={(el) => {
                if (el) {
                  optionRefs.current[index] = el;
                }
              }}
              className={`vs-dropdown__option ${selectedValue === option.value ? 'selected' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                handleSelect(option.value);
              }}
              onKeyDown={(e) => handleOptionKeyDown(e, option.value)}
              role="menuitem"
              aria-selected={selectedValue === option.value}
              tabIndex={-1}
            >
              <span className="vs-dropdown__option-text">{option.label}</span>
              {option.shortcut && (
                <span className="vs-dropdown__option-shortcut">{option.shortcut}</span>
              )}
            </div>
          ))}
          {showConfigureOption && (
            <>
              <div className="vs-dropdown__option-divider" role="separator"></div>
              <div
                ref={(el) => {
                  if (el) {
                    optionRefs.current[options.length] = el;
                  }
                }}
                className="vs-dropdown__option"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onConfigureClick) {
                    onConfigureClick();
                  }
                  setShowDropdown(false);
                  dropdownRef.current?.focus();
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    e.stopPropagation();
                    if (onConfigureClick) {
                      onConfigureClick();
                    }
                    setShowDropdown(false);
                    dropdownRef.current?.focus();
                  }
                }}
                role="menuitem"
                tabIndex={-1}
              >
                <span className="vs-dropdown__option-text">Configure Modes...</span>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
