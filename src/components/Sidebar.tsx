import React from 'react';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-100 p-4 shadow-md">
      <ul>
        <li className="mb-2"><NavLink to="/profile" activeClassName="text-blue-600">Profile</NavLink></li>
        <li className="mb-2"><NavLink to="/settings" activeClassName="text-blue-600">Settings</NavLink></li>
        <li className="mb-2"><button className="text-red-600">Logout</button></li>
      </ul>
    </aside>
  );
};

export default Sidebar;