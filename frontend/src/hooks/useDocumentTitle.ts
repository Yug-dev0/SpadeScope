import { useEffect } from 'react';

const DEFAULT_TITLE = 'SpadeScope — Health Insurance Policy Intelligence';

/**
 * Dynamically update `document.title` per route and restore default on unmount.
 */
export function useDocumentTitle(pageTitle?: string) {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | SpadeScope` : DEFAULT_TITLE;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [pageTitle]);
}
