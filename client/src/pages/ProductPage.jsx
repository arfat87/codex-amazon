import { Box, Grid } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import ProductImageGallery from '../components/product/ProductImageGallery.jsx';
import ProductDetails from '../components/product/ProductDetails.jsx';
import BuyBox from '../components/product/BuyBox.jsx';
import FrequentlyBoughtTogether from '../components/product/FrequentlyBoughtTogether.jsx';
import SimilarProducts from '../components/product/SimilarProducts.jsx';
import ReviewSection from '../components/product/ReviewSection.jsx';
import LoadingSpinner from '../components/shared/LoadingSpinner.jsx';
import { productApi } from '../store/api/productApi.js';

export default function ProductPage() {
  const { slug } = useParams();
  const { data, isLoading } = useQuery({ queryKey: ['product', slug], queryFn: () => productApi.detail(slug) });
  const product = data?.product;

  if (isLoading || !product) return <LoadingSpinner fullPage label="Loading product" />;

  return (
    <Box className="amazon-page section-pad">
      <Grid container spacing={3} sx={{ bgcolor: 'white', p: { xs: 1, md: 2 }, border: '1px solid #D5D9D9' }}>
        <Grid item xs={12} md={5}>
          <ProductImageGallery images={product.images} title={product.title} />
        </Grid>
        <Grid item xs={12} md={4}>
          <ProductDetails product={product} />
        </Grid>
        <Grid item xs={12} md={3}>
          <BuyBox product={product} />
        </Grid>
      </Grid>
      <FrequentlyBoughtTogether product={product} />
      <SimilarProducts currentId={product.id} />
      <ReviewSection product={product} />
    </Box>
  );
}
