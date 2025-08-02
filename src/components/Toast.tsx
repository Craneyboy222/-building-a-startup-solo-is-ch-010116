import React, { useEffect } from 'react';
import classNames from 'classnames';

interface ToastProps {
  message: string;
  duration?: number;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div
      className="fixed bottom-4 right-4 bg-gray-800 text-white p-4 rounded-md shadow-md"
      role="status"
      aria-live="polite"
    >
      {message}
    </div>
  );
};

export default Toast;