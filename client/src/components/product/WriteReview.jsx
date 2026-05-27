import { Box, Button, Rating, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { useSnackbar } from 'notistack';

export default function WriteReview() {
  const [rating, setRating] = useState(5);
  const { enqueueSnackbar } = useSnackbar();

  return (
    <Box component="form" sx={{ mt: 2, display: 'grid', gap: 1 }} onSubmit={(event) => { event.preventDefault(); enqueueSnackbar('Review submitted for moderation', { variant: 'success' }); }}>
      <Typography variant="h3">Write a customer review</Typography>
      <Rating value={rating} onChange={(_, value) => setRating(value || 5)} />
      <TextField label="Review headline" required />
      <TextField label="Share your thoughts" required multiline minRows={3} />
      <Button type="submit" variant="outlined" sx={{ justifySelf: 'start' }}>Submit review</Button>
    </Box>
  );
}
