import { Box, Button, Card, CardContent, Divider, Link, Stack, Typography } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import { amazonColors } from '../../theme/amazonTheme.js';
import { deliveryDate } from '../../utils/formatDate.js';
import PriceDisplay from '../shared/PriceDisplay.jsx';
import QuantitySelector from '../shared/QuantitySelector.jsx';
import AddToCartButton from '../shared/AddToCartButton.jsx';
import WishlistButton from '../shared/WishlistButton.jsx';
import { useState } from 'react';

export default function BuyBox({ product }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <Card sx={{ position: 'sticky', top: 150 }}>
      <CardContent>
        <PriceDisplay price={product.price} originalPrice={product.originalPrice} discount={product.discount} large={false} showMrp={false} />
        <Typography sx={{ color: amazonColors.successGreen, mt: 1, fontWeight: 500 }}>FREE delivery {deliveryDate(1)}</Typography>
        <Typography variant="body2" sx={{ mt: 1 }}>Delivering to Kolkata 700001. <Link>Change</Link></Typography>
        <Typography sx={{ color: product.stock > 0 ? amazonColors.successGreen : amazonColors.errorRed, fontSize: 18, my: 1.5 }}>
          {product.stock > 0 ? 'In Stock' : 'Currently unavailable'}
        </Typography>
        <Typography variant="body2">Sold by: <Link>{product.soldBy}</Link></Typography>
        <Typography variant="body2" sx={{ mb: 1.5 }}>Ships from: Amazon</Typography>
        <QuantitySelector value={quantity} onChange={setQuantity} max={Math.min(10, product.stock)} />
        <Stack spacing={1.2} sx={{ mt: 1.5 }}>
          <AddToCartButton product={product} quantity={quantity} />
          <Button fullWidth sx={{ bgcolor: amazonColors.buyOrange, color: amazonColors.textPrimary, '&:hover': { bgcolor: amazonColors.buyOrangeHover } }}>
            Buy Now
          </Button>
        </Stack>
        <Divider sx={{ my: 1.5 }} />
        <Stack direction="row" alignItems="center" spacing={1}>
          <LockOutlinedIcon fontSize="small" />
          <Link underline="hover">Secure transaction</Link>
        </Stack>
        <Typography variant="body2" sx={{ mt: 1 }}>7 days replacement. Amazon-delivered return policy applies.</Typography>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 1.5 }}>
          <WishlistButton productId={product.id} />
          <Button startIcon={<ShareOutlinedIcon />} size="small">Share</Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
