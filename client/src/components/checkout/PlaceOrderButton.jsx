import { Button } from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';
import { amazonColors } from '../../theme/amazonTheme.js';
import { formatPrice } from '../../utils/formatPrice.js';

export default function PlaceOrderButton({ total, onClick, disabled }) {
  return (
    <Button
      fullWidth
      disabled={disabled}
      startIcon={<LockIcon />}
      onClick={onClick}
      sx={{ bgcolor: amazonColors.buyOrange, color: amazonColors.textPrimary, fontWeight: 700, py: 1.2, '&:hover': { bgcolor: amazonColors.buyOrangeHover } }}
    >
      Place your order · Order total: {formatPrice(total)}
    </Button>
  );
}
