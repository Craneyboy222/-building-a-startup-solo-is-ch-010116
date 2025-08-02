import React from 'react';

type SortProps = {
  options: { value: string; label: string }[];
  selected: string;
  onSortChange: (value: string) => void;
};

const Sort: React.FC<SortProps> = ({ options, selected, onSortChange }) => {
  return (
    <div className="flex items-center">
      <label className="mr-2">Sort by:</label>
      <select
        value={selected}
        onChange={e => onSortChange(e.target.value)}
        className="border p-2 rounded"
        aria-label="Sort"
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Sort;