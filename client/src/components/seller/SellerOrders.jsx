import { Box, Button, Stack, Typography } from '@mui/material';
import { orderSamples } from '../../data/mockData.js';

export default function SellerOrders() {
  return (
    <Box sx={{ bgcolor: 'white', p: 2, border: '1px solid #D5D9D9' }}>
      <Typography variant="h2" sx={{ mb: 2 }}>Seller Orders</Typography>
      {orderSamples.map((order) => (
        <Stack key={order.id} direction={{ xs: 'column', sm: 'row' }} spacing={1} justifyContent="space-between" sx={{ py: 1, borderBottom: '1px solid #D5D9D9' }}>
          <Typography>{order.id} · {order.status}</Typography>
          <Button size="small" variant="outlined">Mark as shipped</Button>
        </Stack>
      ))}
    </Box>
  );
}
