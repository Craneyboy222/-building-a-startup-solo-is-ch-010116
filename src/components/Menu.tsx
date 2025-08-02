import React from 'react';

interface MenuItem {
  label: string;
  href: string;
}

interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <nav>
      <ul className="flex space-x-4">
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="text-gray-700 hover:text-gray-900"
              aria-label={item.label}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;
