import React from 'react';

interface AvatarProps {
  bgColor?: string;
  iconColor?: string;
  size?: string;
  label?: string;
}

const Avatar: React.FC<AvatarProps> = ({
  bgColor = 'bg-[rgba(211,142,107,0.22)]',
  iconColor = 'text-[#333333]',
  size = 'w-48 h-48',
  label,
}) => {
  return (
    <div className={`flex items-center justify-center rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] ${bgColor} ${size}`}>
      {label ? (
        <span className={`font-[var(--font-display)] text-4xl ${iconColor}`}>{label}</span>
      ) : (
        <svg
          className={`w-3/4 h-3/4 ${iconColor}`}
          fill="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A11.666 11.666 0 0112 22.5c-2.786 0-5.433-.976-7.503-2.7a.75.75 0 01-.746-.695z"
            clipRule="evenodd"
          />
        </svg>
      )}
    </div>
  );
};

export default Avatar;
