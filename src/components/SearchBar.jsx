import { useRef } from 'react';
import { SearchIcon } from './Icons';

export default function SearchBar({ value, onChange, placeholder = 'Search...', ariaLabel = 'Search' }) {
  const inputRef = useRef(null);

  const handleClear = () => {
    onChange('');
    inputRef.current?.focus();
  };

  return (
    <div className="search-bar">
      <span className="search-bar-icon">
        <SearchIcon />
      </span>
      <input
        ref={inputRef}
        type="search"
        className="search-bar-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
      />
      {value && (
        <button
          type="button"
          className="search-bar-clear"
          onClick={handleClear}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  );
}
