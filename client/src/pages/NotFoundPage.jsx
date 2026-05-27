import { Box, Button, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <Box className="amazon-page section-pad" sx={{ textAlign: 'center', py: 8 }}>
      <Typography variant="h1">Sorry, we could not find that page</Typography>
      <Typography sx={{ my: 2 }}>Try searching or return to the Amazon Clone homepage.</Typography>
      <Button component={RouterLink} to="/" variant="contained">Go home</Button>
    </Box>
  );
}
