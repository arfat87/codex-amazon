import { Box, Checkbox, Divider, Link, Stack, Typography } from '@mui/material';
import { useDispatch } from 'react-redux';
import { amazonColors } from '../../theme/amazonTheme.js';
import { formatPrice } from '../../utils/formatPrice.js';
import QuantitySelector from '../shared/QuantitySelector.jsx';
import PrimeBadge from '../shared/PrimeBadge.jsx';
import { moveToSaveForLater, removeFromCart, toggleSelected, updateQuantity } from '../../store/slices/cartSlice.js';

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  const { product } = item;

  return (
    <Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '32px 96px 1fr', md: '32px 140px 1fr 120px' }, gap: 2, py: 2 }}>
        <Checkbox checked={item.selected} onChange={() => dispatch(toggleSelected(item.id))} inputProps={{ 'aria-label': `Select ${product.title}` }} />
        <Box component="img" src={product.images[0]} alt={product.title} sx={{ width: '100%', maxWidth: 140, aspectRatio: '1 / 1', objectFit: 'contain' }} />
        <Box>
          <Link href={`/product/${product.slug}`} underline="hover" color="inherit">
            <Typography sx={{ fontSize: 18, lineHeight: 1.25 }}>{product.title}</Typography>
          </Link>
          <Typography sx={{ color: amazonColors.successGreen, mt: 0.5 }}>In Stock</Typography>
          {product.isPrime && <PrimeBadge />}
          <Typography variant="body2">FREE delivery available. Gift options eligible.</Typography>
          <Stack direction="row" spacing={1.2} alignItems="center" flexWrap="wrap" sx={{ mt: 1 }}>
            <QuantitySelector value={item.quantity} onChange={(quantity) => dispatch(updateQuantity({ id: item.id, quantity }))} />
            <Link component="button" underline="hover" onClick={() => dispatch(removeFromCart(item.id))}>Delete</Link>
            <Link component="button" underline="hover" onClick={() => dispatch(moveToSaveForLater(item.id))}>Save for later</Link>
            <Link component="button" underline="hover">See more like this</Link>
            <Link component="button" underline="hover">Share</Link>
          </Stack>
        </Box>
        <Typography sx={{ fontWeight: 700, textAlign: { md: 'right' } }}>{formatPrice(product.price)}</Typography>
      </Box>
      <Divider />
    </Box>
  );
}
