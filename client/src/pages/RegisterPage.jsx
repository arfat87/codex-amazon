import { Box, Paper, Typography } from '@mui/material';
import RegisterForm from '../components/auth/RegisterForm.jsx';
import { amazonColors } from '../theme/amazonTheme.js';

export default function RegisterPage() {
  return (
    <Box sx={{ minHeight: '70vh', display: 'grid', placeItems: 'start center', py: 4, bgcolor: 'white' }}>
      <Box sx={{ width: 380, maxWidth: '92vw' }}>
        <Typography sx={{ textAlign: 'center', color: amazonColors.darkNav, fontSize: 32, fontWeight: 800, mb: 2 }}>
          amazon<span style={{ color: amazonColors.primaryOrange }}>.</span>
        </Typography>
        <Paper variant="outlined" sx={{ p: 2 }}>
          <RegisterForm />
        </Paper>
      </Box>
    </Box>
  );
}
