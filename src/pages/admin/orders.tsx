import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAdminOrders } from '../../store/actions';

const AdminOrdersPage = () => {
  const dispatch = useDispatch();
  const { orders, loading, error } = useSelector(state => state.adminOrders);

  React.useEffect(() => {
    dispatch(fetchAdminOrders());
  }, [dispatch]);

  if (loading) return <div>Loading orders...</div>;
  if (error) return <div>Error loading orders.</div>;

  return (
    <div>
      <h1>Admin Orders</h1>
      <ul>
        {orders.map(order => (
          <li key={order.id}>{order.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default AdminOrdersPage;