import { Box, Grid, Link, Stack, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import CartItem from '../components/cart/CartItem.jsx';
import CartSummary from '../components/cart/CartSummary.jsx';
import EmptyCart from '../components/cart/EmptyCart.jsx';
import SaveForLater from '../components/cart/SaveForLater.jsx';
import ProductCarousel from '../components/home/ProductCarousel.jsx';
import { selectCartCount, selectCartSubtotal } from '../store/slices/cartSlice.js';
import { products } from '../data/mockData.js';

export default function CartPage() {
  const items = useSelector((state) => state.cart.items);
  const saveForLater = useSelector((state) => state.cart.saveForLater);
  const count = useSelector(selectCartCount);
  const subtotal = useSelector(selectCartSubtotal);

  if (!items.length) {
    return (
      <Box className="amazon-page section-pad">
        <EmptyCart />
        <ProductCarousel title="Buy it again" products={products.slice(0, 6)} />
      </Box>
    );
  }

  return (
    <Box className="amazon-page section-pad">
      <Grid container spacing={2}>
        <Grid item xs={12} md={8.5}>
          <Box sx={{ bgcolor: 'white', p: 2, border: '1px solid #D5D9D9' }}>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="h1">Shopping Cart</Typography>
              <Link component="button" underline="hover">Deselect all items</Link>
            </Stack>
            {items.map((item) => <CartItem key={item.id} item={item} />)}
            <Typography sx={{ textAlign: 'right', mt: 1, fontSize: 18 }}>Subtotal ({count} items): <strong>₹{subtotal.toLocaleString('en-IN')}</strong></Typography>
          </Box>
          <SaveForLater items={saveForLater} />
        </Grid>
        <Grid item xs={12} md={3.5}>
          <CartSummary count={count} subtotal={subtotal} />
        </Grid>
      </Grid>
    </Box>
  );
}
