import { Box, CircularProgress, Typography } from '@mui/material';
import { amazonColors } from '../../theme/amazonTheme.js';

export default function LoadingSpinner({ fullPage = false, label = 'Loading' }) {
  return (
    <Box
      sx={{
        minHeight: fullPage ? '70vh' : 160,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: 1.5
      }}
    >
      <CircularProgress sx={{ color: amazonColors.primaryOrange }} />
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
    </Box>
  );
}
