import { Box, Typography } from '@mui/material';
import ProductGrid from '../components/product/ProductGrid.jsx';
import { products } from '../data/mockData.js';

export default function DealPage() {
  return (
    <Box className="amazon-page section-pad">
      <Typography variant="h1" sx={{ mb: 2 }}>Today’s Deals</Typography>
      <ProductGrid products={products.filter((product) => product.discount >= 15)} />
    </Box>
  );
}
