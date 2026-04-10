import React from 'react';
import './style.css';

export function SearchBar({ value, onChange }) {
  return (
    <div className="search-wrapper">
      <div className="search-container">
        <span className="material-symbols-outlined search-icon">search</span>
        <input
          type="text"
          className="search-input"
          placeholder="Search developers..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          spellCheck="false"
        />
      </div>
    </div>
  );
}
