import { useCallback } from 'react';

interface KeyboardNavigationOptions {
  items: any[];
  selectedIndex: number;
  setSelectedIndex: React.Dispatch<React.SetStateAction<number>>;
  onSelect?: (item: any) => void;
  onClose?: () => void;
}

/**
 * Hook that provides keyboard navigation functionality for lists and menus.
 */
export function useKeyboardNavigation({
  items,
  selectedIndex,
  setSelectedIndex,
  onSelect,
  onClose
}: KeyboardNavigationOptions) {
  const handleKeyDown = useCallback((event: React.KeyboardEvent | KeyboardEvent) => {
    const key = event.key;

    if (items.length === 0) return;

    if (key === 'ArrowDown') {
      event.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % items.length);
    } else if (key === 'ArrowUp') {
      event.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
    } else if (key === 'Enter') {
      event.preventDefault();
      if (items[selectedIndex] && onSelect) {
        onSelect(items[selectedIndex]);
      }
    } else if (key === 'Escape') {
      event.preventDefault();
      if (onClose) {
        onClose();
      }
    }
  }, [items, selectedIndex, setSelectedIndex, onSelect, onClose]);

  return { handleKeyDown };
}
