import { Card, CardContent, Button, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { amazonColors } from '../../theme/amazonTheme.js';

export default function SignInBox() {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h2" sx={{ mb: 2 }}>Sign in for your best experience</Typography>
        <Button
          component={RouterLink}
          to="/signin"
          fullWidth
          sx={{ bgcolor: amazonColors.amazonYellow, color: amazonColors.textPrimary, '&:hover': { bgcolor: amazonColors.amazonYellowHover } }}
        >
          Sign in securely
        </Button>
      </CardContent>
    </Card>
  );
}
