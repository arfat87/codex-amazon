import { Box, LinearProgress, Typography } from '@mui/material';
import { amazonColors } from '../../theme/amazonTheme.js';
import StarRating from '../shared/StarRating.jsx';

export default function RatingSummary({ average = 4.5, count = 1000 }) {
  const rows = [5, 4, 3, 2, 1].map((stars) => ({ stars, value: Math.max(8, stars * 16 - 18) }));

  return (
    <Box>
      <StarRating value={average} showValue />
      <Typography sx={{ my: 1 }}>{count.toLocaleString('en-IN')} global ratings</Typography>
      {rows.map((row) => (
        <Box key={row.stars} sx={{ display: 'grid', gridTemplateColumns: '48px 1fr 38px', gap: 1, alignItems: 'center', mb: 0.8 }}>
          <Typography variant="body2">{row.stars} star</Typography>
          <LinearProgress variant="determinate" value={row.value} sx={{ height: 14, borderRadius: 1, bgcolor: '#F0F2F2', '& .MuiLinearProgress-bar': { bgcolor: amazonColors.primaryOrange } }} />
          <Typography variant="body2">{row.value}%</Typography>
        </Box>
      ))}
    </Box>
  );
}
