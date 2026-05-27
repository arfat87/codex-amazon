import { Avatar, Box, Stack, Typography } from '@mui/material';
import StarRating from '../shared/StarRating.jsx';

export default function ReviewCard({ review }) {
  return (
    <Box sx={{ borderBottom: '1px solid #D5D9D9', py: 2 }}>
      <Stack direction="row" alignItems="center" spacing={1}>
        <Avatar>{review.user[0]}</Avatar>
        <Typography fontWeight={700}>{review.user}</Typography>
      </Stack>
      <StarRating value={review.rating} />
      <Typography fontWeight={700}>{review.title}</Typography>
      <Typography variant="body2" color="text.secondary">Verified Purchase</Typography>
      <Typography sx={{ mt: 1 }}>{review.body}</Typography>
    </Box>
  );
}
