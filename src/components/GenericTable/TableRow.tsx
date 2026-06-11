import React from 'react';
import type { User, Column } from '../../interfaces/interface';

interface TableRowProps {
  /** The user data object for this row */
  user: User;
  /** Column definitions – determines order, labels and editability */
  columns: Column<User>[];
  /** Whether this row's checkbox is ticked */
  isSelected: boolean;
  /** Whether this row is currently in inline-edit mode */
  isEditing: boolean;
  /** Draft values while editing (only relevant when isEditing=true) */
  editValues: Partial<User>;
  /** Validation errors for fields being edited */
  editingErrors?: Record<string, string>;
  /** Called when the row checkbox is toggled */
  onSelect: (id: string) => void;
  /** Called when the Edit button is clicked – enters edit mode */
  onEdit: (user: User) => void;
  /** Called when the Save button is clicked – commits edits */
  onSave: () => void;
  /** Called when the Cancel button is clicked – discards edits */
  onCancel: () => void;
  /** Called when the Delete button is clicked – removes row */
  onDelete: (id: string) => void;
  /** Called when any editable field value changes */
  onEditValueChange: (key: keyof User, value: string) => void;
}

const TableRow: React.FC<TableRowProps> = ({
  user,
  columns,
  isSelected,
  isEditing,
  editValues,
  editingErrors = {},
  onSelect,
  onEdit,
  onSave,
  onCancel,
  onDelete,
  onEditValueChange,
}) => {
  return (
    <tr
      className={[
        'table-row',
        isSelected ? 'row-selected' : '',
        isEditing ? 'row-editing' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <td className="col-checkbox">
        <label className="visually-hidden" htmlFor={`row-chk-${user.id}`}>
          Select row {user.id}
        </label>
        <input
          id={`row-chk-${user.id}`}
          type="checkbox"
          checked={isSelected}
          onChange={() => onSelect(user.id)}
          aria-label={`Select ${user.name}`}
        />
      </td>

      {columns.map((col) => (
        <td key={String(col.key)} className="table-cell">
          {isEditing && col.editable ? (
            <div className="cell-edit-container">
              {col.key === 'role' ? (
                <select
                  id={`edit-${String(col.key)}-${user.id}`}
                  className={`cell-edit-input ${editingErrors[col.key] ? 'input-error' : ''}`}
                  value={String(editValues[col.key] ?? '').toLowerCase()}
                  onChange={(e) => onEditValueChange(col.key, e.target.value)}
                  aria-label={`Edit ${col.label} for ${user.name}`}
                >
                  <option value="admin" hidden={String(editValues[col.key] ?? '').toLowerCase() === 'admin'}>Admin</option>
                  <option value="member" hidden={String(editValues[col.key] ?? '').toLowerCase() === 'member'}>Member</option>
                </select>
              ) : (
                <input
                  id={`edit-${String(col.key)}-${user.id}`}
                  type="text"
                  className={`cell-edit-input ${editingErrors[col.key] ? 'input-error' : ''}`}
                  value={String(editValues[col.key] ?? '')}
                  onChange={(e) => onEditValueChange(col.key, e.target.value)}
                  aria-label={`Edit ${col.label} for ${user.name}`}
                />
              )}
              {editingErrors[col.key] && (
                <span className="cell-error-msg" id={`error-${String(col.key)}-${user.id}`}>
                  {editingErrors[col.key]}
                </span>
              )}
            </div>
          ) : (
            <span className={`cell-value ${col.key === 'role' ? `role-badge role-${String(user[col.key]).toLowerCase()}` : ''}`}>
              {String(user[col.key])}
            </span>
          )}
        </td>
      ))}

      <td className="col-actions">
        {isEditing ? (
          <div className="action-group">
            <button
              className="btn btn-save"
              onClick={onSave}
              title="Save changes"
              aria-label={`Save edits for ${user.name}`}
            >
              <span aria-hidden="true">✓</span> Save
            </button>
            <button
              className="btn btn-cancel"
              onClick={onCancel}
              title="Discard changes"
              aria-label="Cancel editing"
            >
              <span aria-hidden="true">✕</span> Cancel
            </button>
          </div>
        ) : (
          <div className="action-group">
            <button
              className="btn btn-edit"
              onClick={() => onEdit(user)}
              title={`Edit ${user.name}`}
              aria-label={`Edit ${user.name}`}
              id={`btn-edit-${user.id}`}
            >
              <span aria-hidden="true">✎</span> Edit
            </button>
            <button
              className="btn btn-delete"
              onClick={() => onDelete(user.id)}
              title={`Delete ${user.name}`}
              aria-label={`Delete ${user.name}`}
              id={`btn-delete-${user.id}`}
            >
              <span aria-hidden="true">🗑</span> Delete
            </button>
          </div>
        )}
      </td>
    </tr>
  );
};

export default TableRow;
