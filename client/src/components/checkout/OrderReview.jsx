import { Box, Divider, Stack, TextField, Typography } from '@mui/material';
import { formatPrice } from '../../utils/formatPrice.js';

export default function OrderReview({ items, subtotal, delivery = 0, discount = 0, tax = Math.round(subtotal * 0.05) }) {
  const total = subtotal + delivery + tax - discount;

  return (
    <Box sx={{ bgcolor: 'white', p: 2, border: '1px solid #D5D9D9' }}>
      <Typography variant="h2" sx={{ mb: 1 }}>Review items and delivery</Typography>
      <Stack spacing={1}>
        {items.map((item) => (
          <Stack key={item.id} direction="row" spacing={1.5}>
            <Box component="img" src={item.product.images[0]} alt={item.product.title} sx={{ width: 58, height: 58, objectFit: 'contain' }} />
            <Box sx={{ flex: 1 }}>
              <Typography className="line-clamp-2">{item.product.title}</Typography>
              <Typography variant="body2">Qty: {item.quantity}</Typography>
            </Box>
            <Typography>{formatPrice(item.product.price * item.quantity)}</Typography>
          </Stack>
        ))}
      </Stack>
      <TextField label="Apply coupon code" size="small" fullWidth sx={{ my: 2 }} />
      <Divider />
      {[
        ['Subtotal', subtotal],
        ['Delivery', delivery],
        ['Discount', -discount],
        ['GST', tax],
        ['Order total', total]
      ].map(([label, value]) => (
        <Stack key={label} direction="row" justifyContent="space-between" sx={{ mt: 1, fontWeight: label === 'Order total' ? 700 : 400 }}>
          <Typography>{label}</Typography>
          <Typography>{formatPrice(value)}</Typography>
        </Stack>
      ))}
    </Box>
  );
}
