import React from 'react';
import { useState, useRef } from 'react';

interface TooltipProps {
  children: React.ReactNode;
  text: string;
}

const Tooltip: React.FC<TooltipProps> = ({ children, text }) => {
  const [show, setShow] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      className="relative flex items-center"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      ref={ref}
    >
      {children}
      {show && (
        <div className="absolute bottom-full mb-2 w-max text-sm bg-gray-800 text-white p-2 rounded">
          {text}
        </div>
      )}
    </div>
  );
};

export default Tooltip;
