import { useEffect, useState } from 'react';

/**
 * Return a debounced copy of `value` that updates only after `delayMs` of inactivity.
 */
export function useDebouncedValue<T>(value: T, delayMs: number = 220): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const handle = window.setTimeout(() => setDebounced(value), delayMs);
    return () => window.clearTimeout(handle);
  }, [value, delayMs]);

  return debounced;
}
