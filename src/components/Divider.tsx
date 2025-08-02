import React from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal', className }) => {
  return (
    <div
      className={
        orientation === 'horizontal'
          ? `border-t border-gray-300 my-4 ${className}`
          : `border-l border-gray-300 mx-4 h-full ${className}`
      }
      role="separator"
    ></div>
  );
};

export default Divider;