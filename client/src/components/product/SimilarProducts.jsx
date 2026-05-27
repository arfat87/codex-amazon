import { products } from '../../data/mockData.js';
import ProductCarousel from '../home/ProductCarousel.jsx';

export default function SimilarProducts({ currentId }) {
  return <ProductCarousel title="Similar products" products={products.filter((item) => item.id !== currentId).slice(0, 6)} />;
}
