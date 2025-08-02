import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAdminProducts } from '../../store/actions';

const AdminProductsPage = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector(state => state.adminProducts);

  React.useEffect(() => {
    dispatch(fetchAdminProducts());
  }, [dispatch]);

  if (loading) return <div>Loading products...</div>;
  if (error) return <div>Error loading products.</div>;

  return (
    <div>
      <h1>Admin Products</h1>
      <ul>
        {products.map(product => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default AdminProductsPage;