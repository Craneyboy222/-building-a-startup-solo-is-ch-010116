import React from 'react';
import classNames from 'classnames';

interface NotificationProps {
  title: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, message, type, onClose }) => {
  const notificationClasses = classNames(
    'p-4 mb-4 rounded-md shadow-md flex items-start justify-between',
    {
      'bg-green-100 text-green-700': type === 'success',
      'bg-red-100 text-red-700': type === 'error',
      'bg-yellow-100 text-yellow-700': type === 'warning',
      'bg-blue-100 text-blue-700': type === 'info',
    }
  );

  return (
    <div className={notificationClasses} role="alert" aria-live="polite">
      <div>
        <strong className="block font-bold">{title}</strong>
        <span>{message}</span>
      </div>
      <button onClick={onClose} aria-label="Close notification" className="ml-4">
        &times;
      </button>
    </div>
  );
};

export default Notification;