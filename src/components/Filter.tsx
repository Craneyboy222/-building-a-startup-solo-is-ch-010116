import React from 'react';

type FilterProps = {
  options: string[];
  selected: string[];
  onFilterChange: (selected: string[]) => void;
};

const Filter: React.FC<FilterProps> = ({ options, selected, onFilterChange }) => {
  const handleCheckboxChange = (option: string) => {
    const newSelected = selected.includes(option)
      ? selected.filter(item => item !== option)
      : [...selected, option];
    onFilterChange(newSelected);
  };

  return (
    <div className="flex flex-col">
      {options.map(option => (
        <label key={option} className="flex items-center">
          <input
            type="checkbox"
            checked={selected.includes(option)}
            onChange={() => handleCheckboxChange(option)}
            className="mr-2"
          />
          {option}
        </label>
      ))}
    </div>
  );
};

export default Filter;