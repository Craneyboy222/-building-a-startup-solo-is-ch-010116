import React from 'react';

interface IconProps {
  name: string;
  size?: number;
  className?: string;
}

const Icon: React.FC<IconProps> = ({ name, size = 24, className }) => {
  return (
    <svg
      className={`icon icon-${name} ${className}`}
      width={size}
      height={size}
      aria-hidden="true"
    >
      <use xlinkHref={`#${name}`} />
    </svg>
  );
};

export default Icon;