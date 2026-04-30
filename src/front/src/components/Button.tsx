import React from 'react';

interface ButtonProps {
  text: string;
  onClick?: () => void;
  bgColor?: string;
  textColor?: string;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  width?: string;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  text,
  onClick,
  bgColor = 'bg-[#D38E6B]',
  textColor = 'text-white',
  className = '',
  type = 'button',
  width = 'w-full',
  disabled = false,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${width} py-3 px-6 rounded-[40px] font-medium text-2xl transition disabled:cursor-not-allowed disabled:opacity-55 active:scale-95 ${bgColor} ${textColor} ${className}`}
    >
      {text}
    </button>
  );
};

export default Button;
