import React from 'react';
import { useRouter } from 'next/router';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { fetchOrderById } from '../../store/ordersSlice';
import OrderDetail from '../../components/OrderDetail';

const OrderDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const dispatch = useDispatch();
  const order = useSelector((state: RootState) => state.orders.items.find(o => o.id === id));
  const loading = useSelector((state: RootState) => state.orders.loading);
  const error = useSelector((state: RootState) => state.orders.error);

  React.useEffect(() => {
    if (id) {
      dispatch(fetchOrderById(id as string));
    }
  }, [dispatch, id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1 className=\