import { Box, LinearProgress, Stack, Typography } from '@mui/material';

export default function TrackOrder({ status = 'shipped' }) {
  const value = status === 'delivered' ? 100 : status === 'shipped' ? 72 : 34;
  return (
    <Box sx={{ bgcolor: 'white', p: 2, border: '1px solid #D5D9D9' }}>
      <Typography variant="h2" sx={{ mb: 2 }}>Track package</Typography>
      <LinearProgress variant="determinate" value={value} sx={{ height: 10, borderRadius: 5 }} />
      <Stack direction="row" justifyContent="space-between" sx={{ mt: 1 }}>
        <Typography>Ordered</Typography>
        <Typography>Shipped</Typography>
        <Typography>Delivered</Typography>
      </Stack>
    </Box>
  );
}
