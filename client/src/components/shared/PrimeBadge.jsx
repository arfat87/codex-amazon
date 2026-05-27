import { Box, Typography } from '@mui/material';
import { amazonColors } from '../../theme/amazonTheme.js';

export default function PrimeBadge() {
  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.25 }}>
      <Typography component="span" sx={{ color: amazonColors.primeBlue, fontWeight: 800, fontSize: 13, lineHeight: 1 }}>
        prime
      </Typography>
      <Box sx={{ width: 26, height: 2, bgcolor: amazonColors.primeBlue, borderRadius: 1, mt: 1 }} />
    </Box>
  );
}
