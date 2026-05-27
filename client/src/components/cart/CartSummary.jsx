import { Box, Button, Card, CardContent, Checkbox, FormControlLabel, Typography } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { Link as RouterLink } from 'react-router-dom';
import { amazonColors } from '../../theme/amazonTheme.js';
import { formatPrice } from '../../utils/formatPrice.js';

export default function CartSummary({ count, subtotal }) {
  return (
    <Card sx={{ position: { md: 'sticky' }, top: 150 }}>
      <CardContent>
        <Typography sx={{ fontSize: 18 }}>
          Subtotal ({count} items): <strong>{formatPrice(subtotal)}</strong>
        </Typography>
        <FormControlLabel control={<Checkbox size="small" />} label="This order contains a gift" sx={{ my: 1 }} />
        <Button
          component={RouterLink}
          to="/checkout"
          fullWidth
          disabled={!count}
          sx={{ bgcolor: amazonColors.amazonYellow, color: amazonColors.textPrimary, '&:hover': { bgcolor: amazonColors.amazonYellowHover } }}
        >
          Proceed to Buy
        </Button>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mt: 1.5, color: 'text.secondary' }}>
          <LockOutlinedIcon fontSize="small" />
          <Typography variant="body2">Secure checkout with encrypted payment processing.</Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
