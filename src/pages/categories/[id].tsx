import React from 'react';
import { useRouter } from 'next/router';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { fetchCategoryById } from '../../store/categoriesSlice';
import CategoryDetail from '../../components/CategoryDetail';

const CategoryDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const dispatch = useDispatch();
  const category = useSelector((state: RootState) => state.categories.items.find(c => c.id === id));
  const loading = useSelector((state: RootState) => state.categories.loading);
  const error = useSelector((state: RootState) => state.categories.error);

  React.useEffect(() => {
    if (id) {
      dispatch(fetchCategoryById(id as string));
    }
  }, [dispatch, id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1 className=\