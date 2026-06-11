import { useState, useEffect } from 'react';
import type { User, Column } from '../interfaces/interface';
import { fetchUsers } from '../services/userService';
import { filterData, paginateData, getTotalPages, clampPage, PAGE_SIZE, isValidEmail } from '../utils/tableUtils';
import { MESSAGES } from '../constants/messages';

export const USER_COLUMNS: Column<User>[] = [
  { key: 'name', label: 'Name', editable: true },
  { key: 'email', label: 'Email', editable: true },
  { key: 'role', label: 'Role', editable: true },
];

export interface UseTableStateReturn {
  loading: boolean;
  error: string | null;
  columns: Column<User>[];
  currentPageData: User[];
  filteredData: User[];
  totalRecordsCount: number;
  currentPage: number;
  totalPages: number;
  searchQuery: string;
  selectedIds: Set<string>;
  editingId: string | null;
  editValues: Partial<User>;
  editingErrors: Record<string, string>;
  setSearchQuery: (query: string) => void;
  setCurrentPage: (page: number) => void;
  toggleSelectRow: (id: string) => void;
  toggleSelectAll: () => void;
  startEdit: (user: User) => void;
  setEditValue: (key: keyof User, value: string) => void;
  saveEdit: () => void;
  cancelEdit: () => void;
  deleteRow: (id: string) => void;
  deleteSelected: () => void;
}

export function useTableState(): UseTableStateReturn {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [allData, setAllData] = useState<User[]>([]);
  const [searchQuery, setSearchQueryState] = useState<string>('');
  const [debouncedSearch, setDebouncedSearch] = useState<string>('');
  const [currentPage, setCurrentPageState] = useState<number>(1);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Partial<User>>({});
  const [editingErrors, setEditingErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;

    async function loadUsers() {
      try {
        const users = await fetchUsers();
        if (!cancelled) {
          setAllData(users);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : MESSAGES.ERR_SOMETHING_WRONG);
          setLoading(false);
        }
      }
    }

    loadUsers();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const filteredData = filterData(allData, debouncedSearch);
  const totalPages = getTotalPages(filteredData.length, PAGE_SIZE);
  const currentPageData = paginateData(filteredData, currentPage, PAGE_SIZE);

  const setSearchQuery = (query: string) => {
    setSearchQueryState(query);
    setCurrentPageState(1);
    setSelectedIds(new Set());
  };

  const setCurrentPage = (page: number) => {
    setCurrentPageState(page);
    setSelectedIds(new Set());
  };

  const toggleSelectRow = (id: string) => {
    setSelectedIds((prev) => {
      const updated = new Set(prev);
      if (updated.has(id)) {
        updated.delete(id);
      } else {
        updated.add(id);
      }
      return updated;
    });
  };

  const toggleSelectAll = () => {
    const pageIds = currentPageData.map((u) => u.id);

    setSelectedIds((prev) => {
      const updated = new Set(prev);
      const allChecked = pageIds.length > 0 && pageIds.every((id) => updated.has(id));

      if (allChecked) {
        pageIds.forEach((id) => updated.delete(id));
      } else {
        pageIds.forEach((id) => updated.add(id));
      }

      return updated;
    });
  };

  const startEdit = (user: User) => {
    setEditingId(user.id);
    setEditValues({ ...user });
    setEditingErrors({});
  };

  const setEditValue = (key: keyof User, value: string) => {
    setEditValues((prev) => ({ ...prev, [key]: value }));
    setEditingErrors((prev) => {
      const updated = { ...prev };
      delete updated[key];
      return updated;
    });
  };

  const saveEdit = () => {
    if (!editingId) return;

    const errors: Record<string, string> = {};
    const nameVal = (editValues.name ?? '').trim();
    const emailVal = (editValues.email ?? '').trim();
    const roleVal = (editValues.role ?? '').trim();

    if (!nameVal) errors.name = MESSAGES.ERR_FIELD_REQUIRED;
    if (!emailVal) errors.email = MESSAGES.ERR_FIELD_REQUIRED;
    if (!roleVal) errors.role = MESSAGES.ERR_FIELD_REQUIRED;

    if (nameVal && !/^[A-Za-z\s]+$/.test(nameVal)) {
      errors.name = MESSAGES.ERR_INVALID_NAME;
    }

    if (emailVal && !isValidEmail(emailVal)) {
      errors.email = MESSAGES.ERR_INVALID_EMAIL;
    }

    if (emailVal && !errors.email) {
      const isDuplicate = allData.some(
        (u) => u.id !== editingId && u.email.toLowerCase() === emailVal.toLowerCase()
      );
      if (isDuplicate) {
        errors.email = MESSAGES.ERR_DUPLICATE_EMAIL;
      }
    }

    if (roleVal && roleVal !== 'admin' && roleVal !== 'member') {
      errors.role = MESSAGES.ERR_INVALID_ROLE;
    }

    if (Object.keys(errors).length > 0) {
      setEditingErrors(errors);
      return;
    }

    setAllData((prev) =>
      prev.map((u) =>
        u.id === editingId
          ? { ...u, name: nameVal, email: emailVal, role: roleVal }
          : u
      )
    );

    setEditingId(null);
    setEditValues({});
    setEditingErrors({});
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValues({});
    setEditingErrors({});
  };

  const deleteRow = (id: string) => {
    setAllData((prev) => {
      const updated = prev.filter((u) => u.id !== id);
      const newFiltered = filterData(updated, searchQuery);
      const newTotal = getTotalPages(newFiltered.length, PAGE_SIZE);
      setCurrentPageState((page) => clampPage(page, newTotal));
      return updated;
    });
    setSelectedIds((prev) => {
      const updated = new Set(prev);
      updated.delete(id);
      return updated;
    });
    setEditingId((prev) => (prev === id ? null : prev));
  };

  const deleteSelected = () => {
    if (selectedIds.size === 0) return;

    setAllData((prev) => {
      const updated = prev.filter((u) => !selectedIds.has(u.id));
      const newFiltered = filterData(updated, searchQuery);
      const newTotal = getTotalPages(newFiltered.length, PAGE_SIZE);
      setCurrentPageState((page) => clampPage(page, newTotal));
      return updated;
    });
    setEditingId((prev) => (prev && selectedIds.has(prev) ? null : prev));
    setSelectedIds(new Set());
  };

  return {
    loading,
    error,
    columns: USER_COLUMNS,
    currentPageData,
    filteredData,
    totalRecordsCount: allData.length,
    currentPage,
    totalPages,
    searchQuery,
    selectedIds,
    editingId,
    editValues,
    editingErrors,
    setSearchQuery,
    setCurrentPage,
    toggleSelectRow,
    toggleSelectAll,
    startEdit,
    setEditValue,
    saveEdit,
    cancelEdit,
    deleteRow,
    deleteSelected,
  };
}
