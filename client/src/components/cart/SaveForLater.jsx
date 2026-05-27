import { Box, Typography } from '@mui/material';
import ProductGrid from '../product/ProductGrid.jsx';

export default function SaveForLater({ items = [] }) {
  if (!items.length) return null;
  return (
    <Box sx={{ bgcolor: 'white', p: 2, mt: 2, border: '1px solid #D5D9D9' }}>
      <Typography variant="h2" sx={{ mb: 2 }}>Saved for later ({items.length} items)</Typography>
      <ProductGrid products={items.map((item) => item.product)} />
    </Box>
  );
}
