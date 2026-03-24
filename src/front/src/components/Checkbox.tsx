import React from 'react';

interface CheckboxProps {
  label: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
  id?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({
  label,
  checked,
  onChange,
  className = '',
  id = 'checkbox'
}) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <label className="relative flex items-center cursor-pointer">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange?.(e.target.checked)}
          className="peer h-5 w-10 cursor-pointer appearance-none rounded-full bg-slate-200 transition-all focus:outline-none checked:bg-[#D38E6B]"
        />
        <span className="absolute left-[2px] top-[2.5px] h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 peer-checked:translate-x-5"></span>
      </label>
      <label htmlFor={id} className="text-[#6b6375] text-sm cursor-pointer select-none">
        {label}
      </label>
    </div>
  );
};

export default Checkbox;
