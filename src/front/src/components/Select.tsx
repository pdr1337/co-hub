import React from 'react';

interface SelectOption {
  key: string | number;
  value: string;
}

interface SelectProps {
  label: string;
  options: SelectOption[];
  value?: string | number;
  onChange?: (value: string) => void;
  id?: string;
  name?: string;
  bgColor?: string;
  className?: string;
  containerClassName?: string;
  error?: boolean;
  errorMessage?: string;
  placeholder?: string;
}

const Select: React.FC<SelectProps> = ({
  label,
  options,
  value,
  onChange,
  id,
  name,
  bgColor = 'bg-[#E9E9E9]',
  className = '',
  containerClassName = '',
  error = false,
  errorMessage = '',
  placeholder = 'Selecione uma opção',
}) => {
  return (
    <div className={`flex flex-col gap-2 w-full ${containerClassName}`}>
      <label htmlFor={id} className="text-[#333333] font-medium text-sm ml-4 text-left">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          name={name}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className={`w-full py-3 px-6 rounded-[30px] border-2 focus:outline-none appearance-none transition-all ${
            error
              ? 'border-red-500 focus:ring-red-500/20'
              : 'border-transparent focus:ring-[#D38E6B]/20'
          } focus:ring-2 ${bgColor} ${className}`}
        >
          <option value="" disabled hidden>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option.key} value={option.key}>
              {option.value}
            </option>
          ))}
        </select>
        {/* Ícone de seta customizado */}
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#333333]">
          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
          </svg>
        </div>
      </div>
      {error && errorMessage && (
        <span className="text-red-500 text-xs ml-4 text-left">
          {errorMessage}
        </span>
      )}
    </div>
  );
};

export default Select;
