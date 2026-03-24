import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  shadow?: string;
  bgColor?: string;
  rounded?: string;
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  shadow = 'shadow-xl',
  bgColor = 'bg-white',
  rounded = 'rounded-[30px]',
}) => {
  return (
    <div className={`${bgColor} ${rounded} ${shadow} ${className}`}>
      {children}
    </div>
  );
};

export default Card;
