import { Box, Typography } from '@mui/material';
import SellerDashboard from '../components/seller/SellerDashboard.jsx';

export default function SellerPage() {
  return (
    <Box className="amazon-page section-pad">
      <Typography variant="h1" sx={{ mb: 2 }}>Seller Central</Typography>
      <SellerDashboard />
    </Box>
  );
}
