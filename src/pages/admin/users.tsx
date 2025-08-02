import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAdminUsers } from '../../store/actions';

const AdminUsersPage = () => {
  const dispatch = useDispatch();
  const { users, loading, error } = useSelector(state => state.adminUsers);

  React.useEffect(() => {
    dispatch(fetchAdminUsers());
  }, [dispatch]);

  if (loading) return <div>Loading users...</div>;
  if (error) return <div>Error loading users.</div>;

  return (
    <div>
      <h1>Admin Users</h1>
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default AdminUsersPage;