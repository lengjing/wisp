import { useState, useCallback } from 'react';

/**
 * Hook that manages dropdown state and provides dropdown-related functionality.
 */
export function useDropdown(initialOpen = false) {
  const [isOpen, setIsOpen] = useState(initialOpen);

  const toggle = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const open = useCallback(() => {
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  return { isOpen, toggle, open, close };
}
