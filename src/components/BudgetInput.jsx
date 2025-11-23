import React, { useState } from 'react';

const BudgetInput = ({ label, value, onChange, placeholder = "0.00", step = 0.01 }) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (e) => {
    const newValue = parseFloat(e.target.value) || 0;
    onChange(newValue);
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  return (
    <div className="mb-5 transition-all duration-300 transform hover:scale-[1.02]">
      <label className={`block text-sm font-semibold mb-2 transition-colors duration-300 ${isFocused ? 'text-indigo-600' : 'text-gray-700'}`}>
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <span className={`font-medium transition-colors duration-300 ${isFocused ? 'text-indigo-600' : 'text-gray-500'}`}>₹</span>
        </div>
        <input
          type="number"
          value={value || ''}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          step={step}
          min="0"
          className={`pl-8 w-full px-4 py-3 border rounded-lg shadow-sm focus:outline-none transition-all duration-300 ${
            isFocused 
              ? 'border-indigo-500 ring-4 ring-indigo-100 shadow-lg' 
              : 'border-gray-300 hover:border-gray-400'
          }`}
        />
      </div>
    </div>
  );
};

export default BudgetInput;