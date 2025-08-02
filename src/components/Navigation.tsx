import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav>
      <ul className="flex space-x-4">
        <li><NavLink to="/dashboard" activeClassName="text-yellow-500">Dashboard</NavLink></li>
        <li><NavLink to="/videos" activeClassName="text-yellow-500">Videos</NavLink></li>
        <li><NavLink to="/tasks" activeClassName="text-yellow-500">Tasks</NavLink></li>
        <li><NavLink to="/calendar" activeClassName="text-yellow-500">Calendar</NavLink></li>
        <li><NavLink to="/crm" activeClassName="text-yellow-500">CRM</NavLink></li>
        <li><NavLink to="/ai-insights" activeClassName="text-yellow-500">AI Insights</NavLink></li>
      </ul>
    </nav>
  );
};

export default Navigation;