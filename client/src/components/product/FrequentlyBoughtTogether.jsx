import { Box, Button, Stack, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { products } from '../../data/mockData.js';
import { formatPrice } from '../../utils/formatPrice.js';
import { amazonColors } from '../../theme/amazonTheme.js';

export default function FrequentlyBoughtTogether({ product }) {
  const bundle = [product, ...products.filter((item) => item.id !== product.id).slice(0, 2)];
  const total = bundle.reduce((sum, item) => sum + item.price, 0);

  return (
    <Box sx={{ bgcolor: 'white', border: '1px solid #D5D9D9', p: 2, mt: 2 }}>
      <Typography variant="h2" sx={{ mb: 1.5 }}>Frequently bought together</Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
        {bundle.map((item, index) => (
          <Stack key={item.id} direction="row" alignItems="center" spacing={2}>
            {index > 0 && <AddIcon />}
            <Box component="img" src={item.images[0]} alt={item.title} sx={{ width: 96, height: 96, objectFit: 'contain', border: '1px solid #D5D9D9' }} />
          </Stack>
        ))}
        <Box sx={{ ml: { sm: 'auto' } }}>
          <Typography>Total price: <strong>{formatPrice(total)}</strong></Typography>
          <Button sx={{ mt: 1, bgcolor: amazonColors.amazonYellow, color: amazonColors.textPrimary, '&:hover': { bgcolor: amazonColors.amazonYellowHover } }}>
            Add all three to Cart
          </Button>
        </Box>
      </Stack>
    </Box>
  );
}
