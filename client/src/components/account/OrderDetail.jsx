import { Box, Typography } from '@mui/material';
import OrderHistory from './OrderHistory.jsx';

export default function OrderDetail({ order }) {
  return (
    <Box>
      <Typography variant="h1" sx={{ mb: 2 }}>Order details</Typography>
      <OrderHistory orders={order ? [order] : []} />
    </Box>
  );
}
