import { Box, Rating, Typography } from '@mui/material';
import { amazonColors } from '../../theme/amazonTheme.js';

export default function StarRating({ value = 0, count, size = 'small', showValue = false }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
      <Rating
        value={Number(value) || 0}
        precision={0.1}
        readOnly
        size={size}
        sx={{ color: amazonColors.ratingStar }}
        aria-label={`${value} out of 5 stars`}
      />
      {showValue && (
        <Typography variant="body2" sx={{ color: amazonColors.linkBlue }}>
          {Number(value).toFixed(1)}
        </Typography>
      )}
      {count !== undefined && (
        <Typography variant="body2" sx={{ color: amazonColors.textSecondary }}>
          ({Number(count).toLocaleString('en-IN')})
        </Typography>
      )}
    </Box>
  );
}
