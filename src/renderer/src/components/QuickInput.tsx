import React, { useState, useEffect, useRef } from 'react';
import './QuickInput.css';

export interface QuickPickItem {
  label: string;
  description?: string;
  detail?: string;
  icon?: string;
  alwaysShow?: boolean;
  // For multi-step input - can return items for another selection or a string for text input
  onSelected?: () => Promise<QuickPickItem[] | { input: string; placeholder?: string; escHint?: string; enterHint?: string } | void>;
  // Hint texts for input mode
  inputEscHint?: string;
  inputEnterHint?: string;
}

interface QuickInputProps {
  title?: string;
  placeholder?: string;
  items: QuickPickItem[];
  onDidAccept?: (item: QuickPickItem, inputValue?: string) => void;
  onDidChangeValue?: (value: string) => void;
  onDidHide?: () => void;
  canSelectMany?: boolean;
  step?: number;
  totalSteps?: number;
  value?: string;
  prompt?: string;
  validationMessage?: string;
  escHint?: string;
  enterHint?: string;
}

const QuickInput: React.FC<QuickInputProps> = ({
  title = 'Quick Pick',
  placeholder = 'Type to search',
  items = [],
  onDidAccept,
  onDidChangeValue,
  onDidHide,
  canSelectMany = false,
  step,
  totalSteps,
  value = '',
  prompt,
  validationMessage,
  escHint = 'press ESC to cancel',
  enterHint = 'press Enter to confirm'
}) => {
  const [inputValue, setInputValue] = useState(value);
  const [filteredItems, setFilteredItems] = useState<QuickPickItem[]>(items);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [inputItems, setInputItems] = useState<QuickPickItem[]>(items);
  const [validationError, setValidationError] = useState(validationMessage);
  const [inputMode, setInputMode] = useState<'list' | 'text'>('list');
  const [inputPrompt, setInputPrompt] = useState('');
  const [inputPlaceholder, setInputPlaceholder] = useState(placeholder);
  const [inputEscHint, setInputEscHint] = useState(escHint);
  const [inputEnterHint, setInputEnterHint] = useState(enterHint);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Add global ESC key listener
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        hide();
      }
    };

    // Add event listener to document
    document.addEventListener('keydown', handleGlobalKeyDown);

    // Cleanup function to remove event listener
    return () => {
      document.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, []);

  // Focus the input when component mounts or when inputMode changes
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [inputMode]);

  // Filter items based on input value
  useEffect(() => {
    if (inputMode === 'list') {
      const filtered = inputItems.filter(item =>
        item.alwaysShow ||
        item.label.toLowerCase().includes(inputValue.toLowerCase()) ||
        (item.description && item.description.toLowerCase().includes(inputValue.toLowerCase())) ||
        (item.detail && item.detail.toLowerCase().includes(inputValue.toLowerCase()))
      );

      setFilteredItems(filtered);
      setSelectedIndex(0);
    }

    if (onDidChangeValue) {
      onDidChangeValue(inputValue);
    }
  }, [inputValue, inputItems, inputMode, onDidChangeValue]);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (inputMode === 'list') {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => Math.min(prev + 1, Math.max(0, filteredItems.length - 1)));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => Math.max(0, prev - 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems.length > 0 && selectedIndex < filteredItems.length) {
          handleItemSelect(filteredItems[selectedIndex]);
        }
      }
    } else if (inputMode === 'text' && e.key === 'Enter') {
      e.preventDefault();
      // In text input mode, accept the input value
      if (onDidAccept) {
        onDidAccept({ label: 'Custom Input' }, inputValue);
      }
      if (!canSelectMany) {
        hide();
      }
    }
  };

  // Handle item selection
  const handleItemSelect = async (item: QuickPickItem) => {
    // Check if this item requires additional input
    if (item.onSelected) {
      try {
        const result = await item.onSelected();
        if (Array.isArray(result)) {
          // Show new items in the picker
          setInputItems(result);
          setFilteredItems(result);
          setInputValue('');
          setSelectedIndex(0);
        } else if (result && typeof result === 'object' && 'input' in result) {
          // Switch to text input mode
          setInputMode('text');
          setInputValue(result.input);
          setInputPrompt(item.label);
          setInputPlaceholder(result.placeholder || 'Enter value...');
          // Set hints from the result or fallback to item hints or defaults
          setInputEscHint(result.escHint || item.inputEscHint || escHint);
          setInputEnterHint(result.enterHint || item.inputEnterHint || enterHint);
        } else {
          // Simple selection
          if (onDidAccept) {
            onDidAccept(item);
          }
          if (!canSelectMany) {
            hide();
          }
        }
      } catch (error) {
        console.error('Error in item selection:', error);
      }
    } else {
      if (onDidAccept) {
        onDidAccept(item);
      }
      if (!canSelectMany) {
        hide();
      }
    }
  };

  // Hide the quick input
  const hide = () => {
    setIsVisible(false);
    if (onDidHide) {
      onDidHide();
    }
  };

  // Scroll to selected item
  useEffect(() => {
    if (listRef.current && listRef.current.children[selectedIndex]) {
      const selectedItem = listRef.current.children[selectedIndex] as HTMLElement;
      selectedItem.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="quick-input">
      <div className="quick-input-header">
        <h2 className="quick-input-title">
          {inputMode === 'text' ? inputPrompt : title}
          {step && totalSteps && (
            <span className="quick-input-step"> ({step}/{totalSteps})</span>
          )}
        </h2>
        {prompt && <p className="quick-input-prompt">{prompt}</p>}
      </div>

      <div className="quick-input-input-container">
        <input
          ref={inputRef}
          type="text"
          className={`quick-input-input ${validationError ? 'invalid' : ''}`}
          placeholder={inputMode === 'text' ? inputPlaceholder : placeholder}
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            setValidationError(undefined);
          }}
          onKeyDown={handleKeyDown}
        />
        {validationError && (
          <div className="quick-input-validation">{validationError}</div>
        )}
      </div>

      {inputMode === 'list' && (
        <ul ref={listRef} className="quick-input-list">
          {filteredItems.length === 0 ? (
            <li className="quick-input-empty">No items found</li>
          ) : (
            filteredItems.map((item, index) => (
              <li
                key={`${item.label}-${index}`}
                className={`quick-input-item ${index === selectedIndex ? 'selected' : ''}`}
                onClick={() => handleItemSelect(item)}
                onMouseEnter={() => setSelectedIndex(index)}
              >
                {item.icon && (
                  <span className="quick-input-item-icon">{item.icon}</span>
                )}
                <span className="quick-input-item-label">{item.label}</span>
                {item.description && (
                  <span className="quick-input-item-description">{item.description}</span>
                )}
                {item.detail && (
                  <span className="quick-input-item-detail">{item.detail}</span>
                )}
              </li>
            ))
          )}
        </ul>
      )}

      {inputMode === 'text' && (
        <div className="quick-input-footer">
          <div className="quick-input-hints">
            <span className="quick-input-hint">{`(${inputEscHint} ${inputEnterHint})`}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickInput;
