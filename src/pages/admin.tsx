import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import AdminNavigation from '../components/AdminNavigation';

const AdminPage: React.FC = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  if (!user || !user.isAdmin) {
    return <div>You do not have access to this page.</div>;
  }

  return (
    <div>
      <h1 className=\