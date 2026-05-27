import { Box, Button, Typography } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Link as RouterLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { amazonColors } from '../theme/amazonTheme.js';

export default function OrderConfirmPage() {
  const order = useSelector((state) => state.orders.currentOrder);
  return (
    <Box className="amazon-page section-pad">
      <Box sx={{ bgcolor: 'white', p: 4, textAlign: 'center', border: '1px solid #D5D9D9' }}>
        <CheckCircleIcon sx={{ fontSize: 84, color: amazonColors.successGreen }} />
        <Typography variant="h1">Order Placed! Thank you</Typography>
        <Typography sx={{ mt: 1 }}>Order ID: {order?.id || 'ORD-DEMO'}</Typography>
        <Typography sx={{ my: 2 }}>You will receive a delivery update by email and in Your Orders.</Typography>
        <Button component={RouterLink} to="/orders" variant="outlined" sx={{ mr: 1 }}>View order</Button>
        <Button component={RouterLink} to="/" variant="contained">Continue Shopping</Button>
      </Box>
    </Box>
  );
}
