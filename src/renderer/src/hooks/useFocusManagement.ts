import { RefObject, useCallback } from 'react';

/**
 * Hook that provides focus management functionality.
 */
export function useFocusManagement() {
  const focusElement = useCallback((element: HTMLElement | null) => {
    if (element) {
      // Use requestAnimationFrame to ensure the element is in the DOM
      requestAnimationFrame(() => {
        element.focus();
      });
    }
  }, []);

  const focusRefElement = useCallback(<T extends HTMLElement>(ref: RefObject<T>) => {
    if (ref.current) {
      focusElement(ref.current);
    }
  }, [focusElement]);

  return { focusElement, focusRefElement };
}
