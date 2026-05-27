import { Box, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';
import ProductGrid from '../components/product/ProductGrid.jsx';
import Breadcrumbs from '../components/shared/Breadcrumbs.jsx';
import { categories, products } from '../data/mockData.js';

export default function CategoryPage() {
  const { slug } = useParams();
  const category = categories.find((item) => item.slug === slug);
  const items = products.filter((product) => product.category === slug);
  return (
    <Box className="amazon-page section-pad">
      <Breadcrumbs items={[{ label: category?.name || slug }]} />
      <Typography variant="h1" sx={{ mb: 2 }}>{category?.name || 'Category'}</Typography>
      <ProductGrid products={items.length ? items : products} />
    </Box>
  );
}
