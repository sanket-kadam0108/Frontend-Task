import React from 'react';
import { TableContext } from './TableContext';
import { useTableState } from '../hooks/useTableState';

export function TableProvider({ children }: { children: React.ReactNode }) {
  const tableState = useTableState();

  return (
    <TableContext.Provider value={tableState}>
      {children}
    </TableContext.Provider>
  );
}
