import React, { useRef } from 'react';
import { useTableContext } from '../../context/TableContext';
import SearchBar from './SearchBar';
import TableRow from './TableRow';
import Pagination from './Pagination';
import '../../styles/table.css';
import { PAGE_SIZE } from '../../utils/tableUtils';
import { MESSAGES } from '../../constants/messages';

const GenericTable: React.FC = () => {
    const {
        loading,
        error,
        columns,
        currentPageData,
        filteredData,
        currentPage,
        totalPages,
        searchQuery,
        selectedIds,
        editingId,
        editValues,
        editingErrors,
        totalRecordsCount,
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
    } = useTableContext();

    const currentPageIds = currentPageData.map((u) => u.id);
    const allPageSelected = currentPageIds.length > 0 && currentPageIds.every((id) => selectedIds.has(id));
    const somePageSelected = currentPageIds.some((id) => selectedIds.has(id)) && !allPageSelected;

    const selectAllRef = useRef<HTMLInputElement>(null);
    React.useEffect(() => {
        if (selectAllRef.current) {
            selectAllRef.current.indeterminate = somePageSelected;
        }
    }, [somePageSelected]);

    return (
        <div className="gt-container">
            <div className="gt-header">
                <div className="gt-title-block">
                    <h1 className="gt-title">User Management</h1>
                    <p className="gt-subtitle">
                        {loading
                            ? MESSAGES.MSG_LOADING
                            : `${filteredData.length} user${filteredData.length !== 1 ? 's' : ''} found`}
                    </p>
                </div>

                {!loading && !error && (
                    <SearchBar
                        value={searchQuery}
                        onChange={setSearchQuery}
                    />
                )}
            </div>

            {loading && (
                <div className="gt-status-panel" role="status" aria-live="polite">
                    <div className="spinner" aria-hidden="true" />
                    <span>{MESSAGES.MSG_FETCHING}</span>
                </div>
            )}

            {error && (
                <div className="gt-status-panel gt-error" role="alert">
                    <span className="error-icon" aria-hidden="true">⚠</span>
                    <div>
                        <strong>{MESSAGES.MSG_FAILED_TO_LOAD}</strong>
                        <p>{error}</p>
                    </div>
                </div>
            )}

            {!loading && !error && (
                <>
                    <div className="gt-table-wrapper">
                        <table className="gt-table" aria-label="Users table">
                            <colgroup>
                                <col className="col-w-check" />
                                <col className="col-w-name" />
                                <col className="col-w-email" />
                                <col className="col-w-role" />
                                <col className="col-w-actions" />
                            </colgroup>

                            <thead className="gt-thead">
                                <tr>
                                    <th className="col-checkbox" scope="col">
                                        <input
                                            ref={selectAllRef}
                                            id="select-all-checkbox"
                                            type="checkbox"
                                            checked={allPageSelected}
                                            onChange={toggleSelectAll}
                                            aria-label="Select or deselect all rows on current page"
                                            title="Select / deselect all on this page"
                                        />
                                    </th>

                                    {columns.map((col) => (
                                        <th
                                            key={String(col.key)}
                                            scope="col"
                                            className="gt-th"
                                        >
                                            {col.label}
                                        </th>
                                    ))}

                                    <th scope="col" className="gt-th th-actions">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {currentPageData.length === 0 ? (
                                    <tr>
                                        <td colSpan={columns.length + 2} className="gt-empty-state">
                                            {totalRecordsCount === 0 ? (
                                                <>
                                                    <div className="empty-icon" aria-hidden="true">📭</div>
                                                    <p><strong>{MESSAGES.MSG_NO_DATA}</strong></p>
                                                </>
                                            ) : (
                                                <>
                                                    <div className="empty-icon" aria-hidden="true">🔍</div>
                                                    <p>No users match <strong>"{searchQuery}"</strong></p>
                                                    <button
                                                        className="btn btn-clear-search"
                                                        onClick={() => setSearchQuery('')}
                                                    >
                                                        Clear search
                                                    </button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ) : (
                                    currentPageData.map((user) => (
                                        <TableRow
                                            key={user.id}
                                            user={user}
                                            columns={columns}
                                            isSelected={selectedIds.has(user.id)}
                                            isEditing={editingId === user.id}
                                            editValues={editValues}
                                            editingErrors={editingErrors}
                                            onSelect={toggleSelectRow}
                                            onEdit={startEdit}
                                            onSave={saveEdit}
                                            onCancel={cancelEdit}
                                            onDelete={deleteRow}
                                            onEditValueChange={setEditValue}
                                        />
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="gt-footer">
                        <div className="footer-left">
                            <button
                                id="btn-delete-selected"
                                className="btn btn-delete-selected"
                                onClick={deleteSelected}
                                disabled={selectedIds.size === 0}
                                aria-label={MESSAGES.MSG_DELETE_SELECTED_ARIA(selectedIds.size)}
                                title={
                                    selectedIds.size === 0
                                        ? MESSAGES.MSG_SELECT_ROWS_TO_DELETE
                                        : MESSAGES.MSG_DELETE_SELECTED_TITLE(selectedIds.size)
                                }
                            >
                                <span aria-hidden="true">🗑</span>
                                Delete Selected
                                {selectedIds.size > 0 && (
                                    <span className="selection-badge" aria-label={`${selectedIds.size} selected`}>
                                        {selectedIds.size}
                                    </span>
                                )}
                            </button>
                        </div>

                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={setCurrentPage}
                            totalItems={filteredData.length}
                            pageSize={PAGE_SIZE}
                        />
                    </div>
                </>
            )}
        </div>
    );
};

export default GenericTable;
