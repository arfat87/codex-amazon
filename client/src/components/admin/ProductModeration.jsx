import { Box, Button, Stack, Typography } from '@mui/material';
import { products } from '../../data/mockData.js';

export default function ProductModeration() {
  return (
    <Box>
      {products.slice(0, 3).map((product) => (
        <Stack key={product.id} direction="row" spacing={2} alignItems="center" sx={{ py: 1, borderBottom: '1px solid #D5D9D9' }}>
          <Typography sx={{ flex: 1 }}>{product.title}</Typography>
          <Button size="small" variant="contained">Approve</Button>
          <Button size="small" color="error" variant="outlined">Reject</Button>
        </Stack>
      ))}
    </Box>
  );
}
