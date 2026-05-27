import { Box, Typography } from '@mui/material';

export default function ProductDescription({ items = [] }) {
  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h2" sx={{ mb: 1 }}>About this item</Typography>
      <Box component="ul" sx={{ pl: 2.2, m: 0 }}>
        {items.map((item) => (
          <Typography component="li" key={item} sx={{ mb: 0.7 }}>
            {item}
          </Typography>
        ))}
      </Box>
    </Box>
  );
}
