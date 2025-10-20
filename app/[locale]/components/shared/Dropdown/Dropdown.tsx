"use client";

import { useState } from "react";

type DropdownOption = {
  label: string;
  value: string;
};

type DropdownProps = {
  options: DropdownOption[];
  selectedOption: DropdownOption;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  icon?: boolean;
};

export default function Dropdown({
  options,
  onChange,
  placeholder = "Select...",
  className = "",
  selectedOption,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<DropdownOption | null>(
    selectedOption || null
  );

  const handleSelect = (option: DropdownOption) => {
    setSelected(option);
    onChange(option.value);
    setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        className={`w-full px-4 py-2 flex justify-between items-center border border-gray-300 rounded-md shadow-sm  focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          !selected ? "text-gray-400" : "text-gray-800"
        }`}
        onClick={() => setIsOpen((prev) => !prev)}
      >
             
        {selected ? selected.label : placeholder}
        {/* اگر آیکون نیاز دارید */}
        <span className="float-right">▼</span>
      </button>

      {isOpen && (
        <ul className="absolute z-10 mt-1 w-full max-h-60 overflow-auto rounded-md border border-gray-300 bg-white shadow-lg focus:outline-none">
          {options.map((option) => (
            <li
              key={option.value}
              onClick={() => handleSelect(option)}
              className={`px-4 py-2 cursor-pointer hover:bg-blue-50 ${
                selected?.value === option.value ? "bg-blue-100" : ""
              }`}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}