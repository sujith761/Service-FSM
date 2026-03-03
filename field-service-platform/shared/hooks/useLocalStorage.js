// ============================================================
// FSM Pro — useLocalStorage Hook
// Syncs React state with localStorage for cross-tab reactivity
// ============================================================

import { useState, useEffect, useCallback } from 'react';

export default function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value) => {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      localStorage.setItem(key, JSON.stringify(valueToStore));
    },
    [key, storedValue]
  );

  // Listen for cross-tab and same-page updates
  useEffect(() => {
    const handleUpdate = (e) => {
      if (e.detail?.key === key || e.key === key) {
        try {
          const item = localStorage.getItem(key);
          setStoredValue(item ? JSON.parse(item) : initialValue);
        } catch { /* ignore */ }
      }
    };

    window.addEventListener('fsm-storage-update', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('fsm-storage-update', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, [key, initialValue]);

  return [storedValue, setValue];
}
