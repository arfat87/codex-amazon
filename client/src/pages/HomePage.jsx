import { Box, Grid } from '@mui/material';
import { useSelector } from 'react-redux';
import HeroBanner from '../components/home/HeroBanner.jsx';
import CategoryGrid from '../components/home/CategoryGrid.jsx';
import DealsCarousel from '../components/home/DealsCarousel.jsx';
import ProductCarousel from '../components/home/ProductCarousel.jsx';
import SignInBox from '../components/home/SignInBox.jsx';
import BrowsingHistory from '../components/home/BrowsingHistory.jsx';
import { products } from '../data/mockData.js';

export default function HomePage() {
  const user = useSelector((state) => state.auth.user);
  return (
    <Box>
      <HeroBanner />
      <Box className="amazon-page section-pad">
        <Grid container spacing={2} alignItems="stretch">
          <Grid item xs={12} md={user ? 12 : 9}>
            <CategoryGrid />
          </Grid>
          {!user && (
            <Grid item xs={12} md={3} sx={{ mt: { md: -10 }, zIndex: 2 }}>
              <SignInBox />
            </Grid>
          )}
        </Grid>
        <DealsCarousel />
        <BrowsingHistory />
        <ProductCarousel title="Frequently bought in your area" products={products.slice(1, 7)} />
        <ProductCarousel title="Recommended for you" products={products.slice().reverse()} />
        <Grid container spacing={2}>
          {['Kitchen upgrades under ₹999', 'Work from home essentials'].map((title, index) => (
            <Grid item xs={12} md={6} key={title}>
              <Box
                sx={{
                  minHeight: 220,
                  bgcolor: 'white',
                  border: '1px solid #D5D9D9',
                  backgroundImage: `linear-gradient(90deg, rgba(19,25,33,.78), rgba(19,25,33,.08)), url(${products[index + 3].images[0]})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  color: 'white',
                  p: 3,
                  fontSize: 28,
                  fontWeight: 800
                }}
              >
                {title}
              </Box>
            </Grid>
          ))}
        </Grid>
        <ProductCarousel title="Buy again" products={products.slice(0, 5)} />
      </Box>
    </Box>
  );
}
