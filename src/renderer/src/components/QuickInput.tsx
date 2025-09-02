import React, { useState, useEffect, useRef, useCallback } from 'react';
import './QuickInput.css';

export interface QuickInputItem {
  id: string;
  label: string;
  description?: string;
  detail?: string;
  icon?: React.ReactNode;
  separator?: boolean;
}

interface QuickInputProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  placeholder?: string;
  items: QuickInputItem[];
  onDidAccept?: (selectedItem: QuickInputItem) => void;
  onDidChangeSelection?: (selectedItem: QuickInputItem) => void;
  buttons?: {
    label: string;
    onClick: () => void;
  }[];
  canSelectMany?: boolean;
  showBackButton?: boolean;
  onBackButtonClick?: () => void;
  progress?: number; // 0-100 percentage
}

const QuickInput: React.FC<QuickInputProps> = ({
  isOpen,
  onClose,
  title = 'Quick Input',
  placeholder = 'Type to search',
  items,
  onDidAccept,
  onDidChangeSelection,
  buttons,
  canSelectMany = false,
  showBackButton = false,
  onBackButtonClick,
  progress
}) => {
  const [filterText, setFilterText] = useState('');
  const [focusedIndex, setFocusedIndex] = useState(0);
  const quickInputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Filter items based on filter text
  const filteredItems = items.filter(item =>
    item.separator ||
    (item.label.toLowerCase().includes(filterText.toLowerCase()) ||
    (item.description && item.description.toLowerCase().includes(filterText.toLowerCase())) ||
    (item.detail && item.detail.toLowerCase().includes(filterText.toLowerCase())))
  );

  // Reset focus when items change
  useEffect(() => {
    setFocusedIndex(0);
  }, [filteredItems.length, filterText]);

  // Handle keyboard navigation
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
      return;
    }

    if (filteredItems.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setFocusedIndex(prev => {
        // Find next non-separator item
        let nextIndex = (prev + 1) % filteredItems.length;
        while (filteredItems[nextIndex]?.separator && nextIndex !== prev) {
          nextIndex = (nextIndex + 1) % filteredItems.length;
        }
        return nextIndex;
      });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setFocusedIndex(prev => {
        // Find previous non-separator item
        let prevIndex = (prev - 1 + filteredItems.length) % filteredItems.length;
        while (filteredItems[prevIndex]?.separator && prevIndex !== prev) {
          prevIndex = (prevIndex - 1 + filteredItems.length) % filteredItems.length;
        }
        return prevIndex;
      });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const selectedItem = filteredItems[focusedIndex];
      if (selectedItem && !selectedItem.separator) {
        onDidAccept?.(selectedItem);
        if (!canSelectMany) {
          onClose();
        }
      }
    }
  }, [filteredItems, focusedIndex, onClose, onDidAccept, canSelectMany]);

  // Focus management
  useEffect(() => {
    if (isOpen) {
      // Focus the input when the quick input opens
      setTimeout(() => {
        inputRef.current?.focus();
      }, 0);
    }
  }, [isOpen]);

  // Scroll focused item into view
  useEffect(() => {
    if (focusedIndex >= 0 && itemRefs.current[focusedIndex]) {
      itemRefs.current[focusedIndex]?.scrollIntoView({
        block: 'nearest'
      });
    }
  }, [focusedIndex]);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (quickInputRef.current && !quickInputRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Handle global key events
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      // Handle Escape key globally
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      document.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, [isOpen, onClose]);

  const handleItemSelect = (item: QuickInputItem, index: number) => {
    if (item.separator) return;
    setFocusedIndex(index);
    onDidChangeSelection?.(item);
    onDidAccept?.(item);
    if (!canSelectMany) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="vs-quick-input" role="dialog" aria-modal="true">
      <div className="vs-quick-input-overlay" />
      <div
        className="vs-quick-input-container"
        ref={quickInputRef}
      >
        <div className="vs-quick-input-header">
          {showBackButton && (
            <button
              className="vs-quick-input-back-button"
              onClick={onBackButtonClick}
              aria-label="Back"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M6.8 8l4.2-4.1-.7-.7L5.5 8l4.8 4.8.7-.7L6.8 8z" />
              </svg>
            </button>
          )}
          <div className="vs-quick-input-title">{title}</div>
        </div>

        {progress !== undefined && progress > 0 && (
          <div className="vs-quick-input-progress" style={{ width: `${progress}%` }} />
        )}

        <div className="vs-quick-input-filter-container">
          <input
            ref={inputRef}
            className="vs-quick-input-filter"
            type="text"
            placeholder={placeholder}
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label={placeholder}
          />
        </div>

        <div className="vs-quick-input-list">
          {filteredItems.length === 0 ? (
            <div className="vs-quick-input-item">
              <span className="vs-quick-input-item-label">No items found</span>
            </div>
          ) : (
            filteredItems.map((item, index) =>
              item.separator ? (
                <div key={item.id} className="vs-quick-input-separator" />
              ) : (
                <div
                  key={item.id}
                  ref={(el) => itemRefs.current[index] = el}
                  className={`vs-quick-input-item ${index === focusedIndex ? 'focused' : ''}`}
                  onClick={() => handleItemSelect(item, index)}
                  onMouseEnter={() => setFocusedIndex(index)}
                >
                  {item.icon && (
                    <div className="vs-quick-input-item-icon">
                      {item.icon}
                    </div>
                  )}
                  <div className="vs-quick-input-item-label">{item.label}</div>
                  {item.description && (
                    <div className="vs-quick-input-item-description">{item.description}</div>
                  )}
                  {item.detail && (
                    <div className="vs-quick-input-item-detail">{item.detail}</div>
                  )}
                </div>
              )
            )
          )}
        </div>

        {buttons && buttons.length > 0 && (
          <div className="vs-quick-input-buttons">
            {buttons.map((button, index) => (
              <button
                key={index}
                className="vs-quick-input-button"
                onClick={button.onClick}
              >
                {button.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuickInput;
