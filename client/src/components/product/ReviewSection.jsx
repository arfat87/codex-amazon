import { Box, Grid, Typography } from '@mui/material';
import RatingSummary from './RatingSummary.jsx';
import ReviewCard from './ReviewCard.jsx';
import WriteReview from './WriteReview.jsx';

const reviews = [
  { user: 'Verified Buyer', rating: 5, title: 'Excellent value and fast delivery', body: 'The product arrived earlier than promised and the build quality feels premium.' },
  { user: 'Aditi Sharma', rating: 4, title: 'Works as described', body: 'Good packaging, reliable performance, and a very simple setup process.' }
];

export default function ReviewSection({ product }) {
  return (
    <Box sx={{ bgcolor: 'white', p: 2, border: '1px solid #D5D9D9', mt: 2 }}>
      <Typography variant="h2" sx={{ mb: 2 }}>Customer reviews</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <RatingSummary average={product.rating?.average} count={product.rating?.count} />
          <WriteReview />
        </Grid>
        <Grid item xs={12} md={8}>
          {reviews.map((review) => <ReviewCard key={review.title} review={review} />)}
        </Grid>
      </Grid>
    </Box>
  );
}
