import { Box, Button, Stack, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { products } from '../../data/mockData.js';
import ProductGrid from '../product/ProductGrid.jsx';

export default function WishList() {
  const list = useSelector((state) => state.wishlist.lists[0]);
  const items = products.filter((product) => list.productIds.includes(product.id));
  return (
    <Box sx={{ bgcolor: 'white', p: 2, border: '1px solid #D5D9D9' }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h2">{list.name}</Typography>
        <Button variant="outlined">Create a List</Button>
      </Stack>
      {items.length ? <ProductGrid products={items} /> : <Typography>Your list is ready for products you want to save.</Typography>}
    </Box>
  );
}
