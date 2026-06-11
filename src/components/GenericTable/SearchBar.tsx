import React from 'react';

interface SearchBarProps {
  /** Current search text (controlled) */
  value: string;
  /** Called on every keystroke; debouncing is handled in useTableState */
  onChange: (value: string) => void;
  /** Placeholder text shown when the input is empty */
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Search by name, email, role…',
}) => {
  return (
    <div className="search-bar-wrapper" role="search">
      <svg
        className="search-icon"
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.8" />
        <path d="M14 14l3.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>

      <input
        id="table-search-input"
        type="search"
        className="search-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search users"
        autoComplete="off"
        spellCheck={false}
      />

      {value && (
        <button
          className="search-clear-btn"
          onClick={() => onChange('')}
          aria-label="Clear search"
          title="Clear search"
          type="button"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;
