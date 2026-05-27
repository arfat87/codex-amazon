import { Box, Button, Stack, TextField, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import OrderHistory from '../components/account/OrderHistory.jsx';

export default function OrdersPage() {
  const orders = useSelector((state) => state.orders.items);
  return (
    <Box className="amazon-page section-pad">
      <Typography variant="h1" sx={{ mb: 2 }}>Your Orders</Typography>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={1} sx={{ mb: 2 }}>
        {['Orders', 'Open Orders', 'Cancelled Orders', 'Buy Again', 'Not Yet Shipped', 'Local Store Orders'].map((tab) => <Button key={tab} variant={tab === 'Orders' ? 'contained' : 'outlined'}>{tab}</Button>)}
        <TextField size="small" placeholder="Search all orders" sx={{ ml: { md: 'auto' } }} />
      </Stack>
      <OrderHistory orders={orders} />
    </Box>
  );
}
