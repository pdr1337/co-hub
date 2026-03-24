import React from 'react';

interface ButtonProps {
  text: string;
  onClick?: () => void;
  bgColor?: string;
  textColor?: string;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  width?: string;
}

const Button: React.FC<ButtonProps> = ({
  text,
  onClick,
  bgColor = 'bg-[#D38E6B]',
  textColor = 'text-black',
  className = '',
  type = 'button',
  width = 'w-full',
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${width} py-3 px-6 rounded-[40px] font-medium text-2xl transition-transform active:scale-95 ${bgColor} ${textColor} ${className}`}
    >
      {text}
    </button>
  );
};

export default Button;
