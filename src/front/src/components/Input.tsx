import React from 'react';

interface InputProps {
  label: string;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  id?: string;
  name?: string;
  bgColor?: string;
  className?: string;
  containerClassName?: string;
  error?: boolean;
  errorMessage?: string;
}

const Input: React.FC<InputProps> = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  id,
  name,
  bgColor = 'bg-[#E9E9E9]',
  className = '',
  containerClassName = '',
  error = false,
  errorMessage = '',
}) => {
  return (
    <div className={`flex flex-col gap-2 w-full ${containerClassName}`}>
      <label htmlFor={id} className="text-[#333333] font-medium text-sm ml-4 text-left">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full py-3 px-6 rounded-[30px] border-2 focus:outline-none transition-all ${error
          ? 'border-red-500 focus:ring-red-500/20'
          : 'border-transparent focus:ring-[#D38E6B]/20'
          } focus:ring-2 ${bgColor} ${className}`}
      />
      {error && errorMessage && (
        <span className="text-red-500 text-xs ml-4 text-left">
          {errorMessage}
        </span>
      )}
    </div>
  );
};

export default Input;
