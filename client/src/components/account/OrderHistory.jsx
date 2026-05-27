import { Box, Button, Stack, Typography } from '@mui/material';
import { formatDate } from '../../utils/formatDate.js';
import { formatPrice } from '../../utils/formatPrice.js';

export default function OrderHistory({ orders = [] }) {
  return (
    <Stack spacing={2}>
      {orders.map((order) => (
        <Box key={order.id} sx={{ bgcolor: 'white', border: '1px solid #D5D9D9' }}>
          <Box sx={{ bgcolor: '#F0F2F2', p: 1.5, display: 'grid', gridTemplateColumns: { sm: 'repeat(4, 1fr)' }, gap: 1 }}>
            <Typography variant="body2">ORDER PLACED<br /><strong>{formatDate(order.placedAt)}</strong></Typography>
            <Typography variant="body2">TOTAL<br /><strong>{formatPrice(order.total)}</strong></Typography>
            <Typography variant="body2">SHIP TO<br /><strong>{order.shipTo}</strong></Typography>
            <Typography variant="body2">ORDER #<br /><strong>{order.id}</strong></Typography>
          </Box>
          <Box sx={{ p: 2 }}>
            <Typography variant="h3" color={order.status === 'Delivered' ? 'success.main' : 'text.primary'}>
              {order.status === 'Delivered' ? `Delivered ${formatDate(order.deliveredAt)}` : `Arriving ${formatDate(order.deliveredAt)}`}
            </Typography>
            {order.items.map((item) => (
              <Stack key={item.id} direction="row" spacing={2} sx={{ my: 1.5 }}>
                <Box component="img" src={item.images[0]} alt={item.title} sx={{ width: 86, height: 86, objectFit: 'contain' }} />
                <Box sx={{ flex: 1 }}>
                  <Typography>{item.title}</Typography>
                  <Button size="small" variant="outlined" sx={{ mt: 1 }}>View your item</Button>
                </Box>
              </Stack>
            ))}
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {['Track Package', 'Return or Replace', 'Write a product review', 'Leave seller feedback'].map((action) => <Button key={action} size="small" variant="outlined">{action}</Button>)}
            </Stack>
          </Box>
        </Box>
      ))}
    </Stack>
  );
}
