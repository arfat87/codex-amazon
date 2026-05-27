import { Box, Button, Grid, Typography } from '@mui/material';
import ProductGrid from '../components/product/ProductGrid.jsx';
import { products } from '../data/mockData.js';
import { amazonColors } from '../theme/amazonTheme.js';

export default function PrimePage() {
  return (
    <Box>
      <Box sx={{ bgcolor: amazonColors.primeBlue, color: 'white', py: 5 }}>
        <Box className="amazon-page section-pad">
          <Typography sx={{ fontSize: 54, fontWeight: 800, lineHeight: 1 }}>prime</Typography>
          <Typography sx={{ fontSize: 21, mb: 2 }}>Fast, free delivery and exclusive deals on eligible products.</Typography>
          <Button sx={{ bgcolor: amazonColors.amazonYellow, color: amazonColors.textPrimary, '&:hover': { bgcolor: amazonColors.amazonYellowHover } }}>Start Prime membership</Button>
        </Box>
      </Box>
      <Box className="amazon-page section-pad">
        <Grid container spacing={2}><Grid item xs={12}><ProductGrid products={products.filter((product) => product.isPrime)} /></Grid></Grid>
      </Box>
    </Box>
  );
}
