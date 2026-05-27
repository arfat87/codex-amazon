import { Box, Typography } from '@mui/material';
import { amazonColors } from '../../theme/amazonTheme.js';
import { formatPrice } from '../../utils/formatPrice.js';

export default function PriceDisplay({ price, originalPrice, discount, large = false, showMrp = true }) {
  return (
    <Box>
      {discount > 0 && large && (
        <Typography component="span" sx={{ color: amazonColors.errorRed, fontSize: 24, mr: 1 }}>
          -{discount}%
        </Typography>
      )}
      <Typography
        component="span"
        sx={{
          fontSize: large ? 28 : 18,
          fontWeight: large ? 400 : 700,
          color: large && discount ? amazonColors.priceRed : amazonColors.textPrimary
        }}
      >
        {formatPrice(price)}
      </Typography>
      {showMrp && originalPrice > price && (
        <Typography variant="body2" sx={{ color: amazonColors.textSecondary, mt: 0.25 }}>
          M.R.P.: <Box component="span" sx={{ textDecoration: 'line-through' }}>{formatPrice(originalPrice)}</Box>
        </Typography>
      )}
    </Box>
  );
}
