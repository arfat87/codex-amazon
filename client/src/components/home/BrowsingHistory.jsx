import { useSelector } from 'react-redux';
import { products } from '../../data/mockData.js';
import ProductCarousel from './ProductCarousel.jsx';

export default function BrowsingHistory() {
  const user = useSelector((state) => state.auth.user);
  if (!user) return null;
  return <ProductCarousel title="Based on your browsing history" products={products.slice().reverse()} />;
}
