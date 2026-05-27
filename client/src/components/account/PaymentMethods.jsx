import { Box, Button, Typography } from '@mui/material';

export default function PaymentMethods() {
  return (
    <Box sx={{ bgcolor: 'white', p: 2, border: '1px solid #D5D9D9' }}>
      <Typography variant="h2">Payment methods</Typography>
      <Typography sx={{ my: 1 }}>No saved cards. Payment method tokens are stored securely by Stripe when configured.</Typography>
      <Button variant="outlined">Add a payment method</Button>
    </Box>
  );
}
