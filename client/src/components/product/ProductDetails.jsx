import { Box, Chip, Divider, Link, Stack, Typography } from '@mui/material';
import StarRating from '../shared/StarRating.jsx';
import PriceDisplay from '../shared/PriceDisplay.jsx';
import Breadcrumbs from '../shared/Breadcrumbs.jsx';
import ProductDescription from './ProductDescription.jsx';
import TechnicalSpecs from './TechnicalSpecs.jsx';

export default function ProductDetails({ product }) {
  return (
    <Box>
      <Breadcrumbs items={[{ label: product.category, to: `/category/${product.category}` }, { label: product.brand }]} />
      <Link underline="hover" sx={{ fontSize: 13 }}>Visit the {product.brand} Store</Link>
      <Typography sx={{ fontSize: 21, lineHeight: 1.25, mt: 0.5 }}>{product.title}</Typography>
      <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, flexWrap: 'wrap' }}>
        <StarRating value={product.rating?.average} count={product.rating?.count} showValue />
        <Link underline="hover" sx={{ fontSize: 13 }}>{Math.round((product.rating?.count || 0) / 4).toLocaleString('en-IN')} answered questions</Link>
      </Stack>
      <Divider sx={{ my: 1.5 }} />
      <PriceDisplay price={product.price} originalPrice={product.originalPrice} discount={product.discount} large />
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>Inclusive of all taxes</Typography>
      <Typography sx={{ mt: 1 }}>EMI starts at ₹{Math.max(499, Math.round(product.price / 12)).toLocaleString('en-IN')}. No Cost EMI available.</Typography>
      <Stack direction="row" spacing={1} sx={{ my: 2, flexWrap: 'wrap' }}>
        {['Black', 'Silver', 'Blue'].map((variant) => (
          <Chip key={variant} label={variant} variant={variant === 'Black' ? 'filled' : 'outlined'} color={variant === 'Black' ? 'primary' : 'default'} />
        ))}
      </Stack>
      <ProductDescription items={product.description} />
      <TechnicalSpecs rows={product.specifications} />
    </Box>
  );
}
