import { products } from '../../data/mockData.js';
import ProductCarousel from './ProductCarousel.jsx';

export default function DealsCarousel() {
  const deals = products.filter((product) => product.discount >= 14);
  return <ProductCarousel title="Today's Deals" subtitle="Lightning deals refresh throughout the day" products={deals} />;
}
