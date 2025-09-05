import React, { useState, useEffect, useRef, KeyboardEvent } from 'react';
import { Button, Input, Text } from '@fluentui/react-components';
import { CheckmarkRegular, ChevronRightRegular, SearchRegular } from '@fluentui/react-icons';
import './QuickInput.css';

// Define types for QuickInput
interface QuickPickItem {
  label: string;
  description?: string;
  detail?: string;
  icon?: React.ReactNode;
  picked?: boolean;
  alwaysShow?: boolean;
}

interface QuickPickSeparator {
  type: 'separator';
  label?: string;
}

type QuickPickItemOrSeparator = QuickPickItem | QuickPickSeparator;

interface QuickInputProps {
  title?: string;
  placeholder?: string;
  items?: QuickPickItemOrSeparator[];
  canSelectMany?: boolean;
  matchOnDescription?: boolean;
  matchOnDetail?: boolean;
  onDidAccept?: (selectedItems: QuickPickItem[]) => void;
  onDidChangeSelection?: (selectedItems: QuickPickItem[]) => void;
  onDidHide?: () => void;
  onCancel?: () => void;
  value?: string;
  buttons?: Array<{ icon: React.ReactNode; tooltip?: string }>;
}

const QuickInput: React.FC<QuickInputProps> = ({
  title = 'Quick Pick',
  placeholder = 'Type to search',
  items = [],
  canSelectMany = false,
  matchOnDescription = false,
  matchOnDetail = false,
  onDidAccept,
  onDidChangeSelection,
  onDidHide,
  onCancel,
  value = '',
  buttons = []
}) => {
  const [inputValue, setInputValue] = useState(value);
  const [selectedItems, setSelectedItems] = useState<QuickPickItem[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [filteredItems, setFilteredItems] = useState<QuickPickItemOrSeparator[]>(items);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Filter items based on input value
  useEffect(() => {
    if (!inputValue) {
      setFilteredItems(items);
      return;
    }

    const filtered = items.filter(item => {
      if ('type' in item && item.type === 'separator') {
        return true;
      }

      const quickItem = item as QuickPickItem;
      const searchText = inputValue.toLowerCase();

      // Check label
      if (quickItem.label.toLowerCase().includes(searchText)) {
        return true;
      }

      // Check description if enabled
      if (matchOnDescription && quickItem.description && quickItem.description.toLowerCase().includes(searchText)) {
        return true;
      }

      // Check detail if enabled
      if (matchOnDetail && quickItem.detail && quickItem.detail.toLowerCase().includes(searchText)) {
        return true;
      }

      return false;
    });

    setFilteredItems(filtered);

    // Reset active index when filtering
    setActiveIndex(0);
  }, [inputValue, items, matchOnDescription, matchOnDetail]);

  // Handle keyboard navigation
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      onCancel?.();
      onDidHide?.();
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems.length > 0) {
        const activeItem = getActiveItem();
        if (activeItem) {
          handleItemSelect(activeItem);
        } else if (selectedItems.length > 0) {
          onDidAccept?.(selectedItems);
          onDidHide?.();
        }
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      moveSelection(1);
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      moveSelection(-1);
      return;
    }

    if (e.key === ' ') {
      if (canSelectMany && filteredItems.length > 0) {
        const activeItem = getActiveItem();
        if (activeItem) {
          e.preventDefault();
          toggleItemSelection(activeItem);
        }
      }
    }
  };

  // Get the currently active item
  const getActiveItem = (): QuickPickItem | null => {
    if (activeIndex < 0 || activeIndex >= filteredItems.length) return null;

    let currentIndex = 0;
    for (const item of filteredItems) {
      if (!('type' in item || item.type === 'separator')) {
        if (currentIndex === activeIndex) {
          return item as QuickPickItem;
        }
        currentIndex++;
      }
    }
    return null;
  };

  // Move selection up or down
  const moveSelection = (direction: number) => {
    if (filteredItems.length === 0) return;

    let newIndex = activeIndex + direction;

    // Skip separators when moving
    while (newIndex >= 0 && newIndex < filteredItems.length) {
      const item = filteredItems[newIndex];
      if (!('type' in item || item.type === 'separator')) {
        break;
      }
      newIndex += direction;
    }

    // Wrap around
    if (newIndex < 0) {
      newIndex = filteredItems.length - 1;
      // Skip backwards to find last non-separator
      while (newIndex >= 0 && ('type' in filteredItems[newIndex] && filteredItems[newIndex].type === 'separator')) {
        newIndex--;
      }
    } else if (newIndex >= filteredItems.length) {
      newIndex = 0;
      // Skip forwards to find first non-separator
      while (newIndex < filteredItems.length && ('type' in filteredItems[newIndex] && filteredItems[newIndex].type === 'separator')) {
        newIndex++;
      }
    }

    if (newIndex >= 0 && newIndex < filteredItems.length) {
      setActiveIndex(newIndex);

      // Scroll to the active item
      if (listRef.current) {
        const listItem = listRef.current.children[newIndex] as HTMLElement;
        if (listItem) {
          listItem.scrollIntoView({ block: 'nearest' });
        }
      }
    }
  };

  // Toggle item selection in multi-select mode
  const toggleItemSelection = (item: QuickPickItem) => {
    const isSelected = selectedItems.some(selected => selected.label === item.label);
    let newSelectedItems: QuickPickItem[];

    if (isSelected) {
      newSelectedItems = selectedItems.filter(selected => selected.label !== item.label);
    } else {
      newSelectedItems = [...selectedItems, item];
    }

    setSelectedItems(newSelectedItems);
    onDidChangeSelection?.(newSelectedItems);
  };

  // Handle item selection
  const handleItemSelect = (item: QuickPickItem) => {
    if (canSelectMany) {
      toggleItemSelection(item);
    } else {
      setSelectedItems([item]);
      onDidChangeSelection?.([item]);
      onDidAccept?.([item]);
      onDidHide?.();
    }
  };

  // Focus the input when component mounts
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Render item or separator
  const renderItem = (item: QuickPickItemOrSeparator, index: number) => {
    if ('type' in item && item.type === 'separator') {
      return (
        <div key={index} className="quick-input-separator">
          {item.label && <div className="quick-input-separator-label">{item.label}</div>}
        </div>
      );
    }

    const quickItem = item as QuickPickItem;
    const isSelected = canSelectMany
      ? selectedItems.some(selected => selected.label === quickItem.label)
      : selectedItems.length > 0 && selectedItems[0].label === quickItem.label;
    const isActive = index === activeIndex;

    return (
      <li
        key={index}
        className={`quick-input-item ${isSelected ? 'selected' : ''} ${isActive ? 'active' : ''}`}
        onClick={() => handleItemSelect(quickItem)}
        onMouseEnter={() => setActiveIndex(index)}
      >
        <div className="quick-input-item-icon">
          {canSelectMany ? (
            isSelected ? <CheckmarkRegular /> : null
          ) : (
            quickItem.icon || <ChevronRightRegular />
          )}
        </div>
        <div className="quick-input-item-content">
          <div className="quick-input-item-label">{quickItem.label}</div>
          {quickItem.description && (
            <div className="quick-input-item-description">{quickItem.description}</div>
          )}
        </div>
        {quickItem.detail && (
          <div className="quick-input-item-detail">{quickItem.detail}</div>
        )}
      </li>
    );
  };

  // Count non-separator items
  const nonSeparatorItemCount = items.filter(
    item => !('type' in item && item.type === 'separator')
  ).length;

  return (
    <div className="quick-input-container">
      <div className="quick-input-header">
        <Text className="quick-input-title">{title}</Text>
        <div className="quick-input-progress">
          <div
            className="quick-input-progress-bar"
            style={{ width: `${nonSeparatorItemCount > 0 ? (selectedItems.length / nonSeparatorItemCount) * 100 : 0}%` }}
          />
        </div>
      </div>

      <div className="quick-input-body">
        <div className="quick-input-input-container">
          <Input
            ref={inputRef}
            className="quick-input-input"
            placeholder={placeholder}
            value={inputValue}
            onChange={(e, data) => setInputValue(data.value)}
            onKeyDown={handleKeyDown}
            contentBefore={<SearchRegular />}
          />
        </div>

        {filteredItems.length > 0 ? (
          <div className="quick-input-list-container">
            <ul ref={listRef} className="quick-input-list">
              {filteredItems.map((item, index) => renderItem(item, index))}
            </ul>
          </div>
        ) : (
          <div className="quick-input-empty">
            <Text>No items found</Text>
          </div>
        )}

        <div className="quick-input-buttons">
          <Button
            className="quick-input-button secondary"
            onClick={() => {
              onCancel?.();
              onDidHide?.();
            }}
          >
            Cancel
          </Button>
          <Button
            className="quick-input-button"
            disabled={selectedItems.length === 0}
            onClick={() => {
              onDidAccept?.(selectedItems);
              onDidHide?.();
            }}
          >
            OK
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuickInput;
