import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAdminAnalytics } from '../../store/actions';

const AdminAnalyticsPage = () => {
  const dispatch = useDispatch();
  const { analytics, loading, error } = useSelector(state => state.adminAnalytics);

  React.useEffect(() => {
    dispatch(fetchAdminAnalytics());
  }, [dispatch]);

  if (loading) return <div>Loading analytics...</div>;
  if (error) return <div>Error loading analytics.</div>;

  return (
    <div>
      <h1>Admin Analytics</h1>
      <div>{JSON.stringify(analytics)}</div>
    </div>
  );
};

export default AdminAnalyticsPage;