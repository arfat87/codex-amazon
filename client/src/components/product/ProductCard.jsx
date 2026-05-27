import { Box, Button, Card, CardContent, CardMedia, Chip, Link, Stack, Typography } from '@mui/material';
import FlashOnIcon from '@mui/icons-material/FlashOn';
import { Link as RouterLink } from 'react-router-dom';
import { amazonColors } from '../../theme/amazonTheme.js';
import StarRating from '../shared/StarRating.jsx';
import PriceDisplay from '../shared/PriceDisplay.jsx';
import PrimeBadge from '../shared/PrimeBadge.jsx';
import AddToCartButton from '../shared/AddToCartButton.jsx';
import WishlistButton from '../shared/WishlistButton.jsx';

export default function ProductCard({ product, listMode = false }) {
  return (
    <Card
      sx={{
        height: '100%',
        display: listMode ? 'grid' : 'flex',
        gridTemplateColumns: listMode ? '210px 1fr auto' : undefined,
        flexDirection: 'column',
        transition: 'box-shadow 140ms ease, transform 140ms ease',
        '&:hover': { boxShadow: '0 2px 10px rgba(0,0,0,0.2)', transform: 'translateY(-1px)' }
      }}
    >
      <Box sx={{ position: 'relative', bgcolor: 'white' }}>
        {product.discount >= 30 && (
          <Chip
            icon={<FlashOnIcon />}
            label={`${product.discount}% off`}
            size="small"
            sx={{ position: 'absolute', left: 8, top: 8, bgcolor: amazonColors.dealBadge, color: 'white', zIndex: 1 }}
          />
        )}
        <CardMedia
          component={RouterLink}
          to={`/product/${product.slug || product.id}`}
          image={product.images?.[0]}
          title={product.title}
          sx={{ aspectRatio: '1 / 1', backgroundSize: 'contain', backgroundColor: 'white', m: 1 }}
        />
      </Box>
      <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 0.8, flex: 1, p: 1.5 }}>
        {product.isSponsored && (
          <Typography sx={{ color: amazonColors.textSecondary, fontSize: 11, letterSpacing: 0.2 }}>SPONSORED</Typography>
        )}
        <Link component={RouterLink} to={`/product/${product.slug || product.id}`} underline="hover" color="inherit">
          <Typography className="line-clamp-2" sx={{ fontSize: 14, minHeight: 40 }}>
            {product.title}
          </Typography>
        </Link>
        <StarRating value={product.rating?.average} count={product.rating?.count} />
        <PriceDisplay price={product.price} originalPrice={product.originalPrice} discount={product.discount} />
        <Typography sx={{ color: amazonColors.successGreen, fontSize: 13 }}>FREE delivery by Tomorrow</Typography>
        {product.stock < 5 && <Typography sx={{ color: amazonColors.errorRed, fontSize: 13 }}>Only {product.stock} left in stock</Typography>}
        {product.isPrime && <PrimeBadge />}
        <Stack direction="row" spacing={1} sx={{ mt: 'auto' }}>
          <AddToCartButton product={product} compact />
          <Button
            component={RouterLink}
            to={`/product/${product.slug || product.id}`}
            sx={{ bgcolor: amazonColors.buyOrange, color: amazonColors.textPrimary, '&:hover': { bgcolor: amazonColors.buyOrangeHover } }}
          >
            Buy Now
          </Button>
          <WishlistButton productId={product.id} />
        </Stack>
      </CardContent>
    </Card>
  );
}
