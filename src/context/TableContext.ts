import { createContext, useContext } from 'react';
import type { UseTableStateReturn } from '../hooks/useTableState';

export const TableContext = createContext<UseTableStateReturn | undefined>(undefined);

export function useTableContext(): UseTableStateReturn {
  const context = useContext(TableContext);

  if (context === undefined) {
    throw new Error('useTableContext must be used inside a TableProvider');
  }

  return context;
}
