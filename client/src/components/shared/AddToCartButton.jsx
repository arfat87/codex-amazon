import { Button } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { amazonColors } from '../../theme/amazonTheme.js';
import { useCart } from '../../hooks/useCart.js';

export default function AddToCartButton({ product, quantity = 1, fullWidth = true, compact = false }) {
  const cart = useCart();

  return (
    <Button
      fullWidth={fullWidth}
      startIcon={compact ? null : <ShoppingCartIcon />}
      aria-label={`Add ${product?.title || 'product'} to cart`}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        if (product) cart.add(product, quantity);
      }}
      sx={{
        bgcolor: amazonColors.amazonYellow,
        color: amazonColors.textPrimary,
        border: '1px solid #FCD200',
        '&:hover': { bgcolor: amazonColors.amazonYellowHover }
      }}
    >
      Add to Cart
    </Button>
  );
}
