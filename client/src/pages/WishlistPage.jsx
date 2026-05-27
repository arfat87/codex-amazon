import { Box, Typography } from '@mui/material';
import WishList from '../components/account/WishList.jsx';

export default function WishlistPage() {
  return (
    <Box className="amazon-page section-pad">
      <Typography variant="h1" sx={{ mb: 2 }}>Your Lists</Typography>
      <WishList />
    </Box>
  );
}
