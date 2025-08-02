import React from 'react';
import { ChevronRightIcon } from '@heroicons/react/solid';

interface BreadcrumbProps {
  items: { label: string; href: string }[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav className="flex" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-4">
        {items.map((item, index) => (
          <li key={item.href}>
            <div className="flex items-center">
              {index > 0 && <ChevronRightIcon className="h-5 w-5 text-gray-400" />}
              <a
                href={item.href}
                className="ml-4 text-sm font-medium text-gray-500 hover:text-gray-700"
                aria-current={index === items.length - 1 ? 'page' : undefined}
              >
                {item.label}
              </a>
            </div>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
