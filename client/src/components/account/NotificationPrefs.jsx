import { Box, FormControlLabel, Switch, Typography } from '@mui/material';

export default function NotificationPrefs() {
  return (
    <Box sx={{ bgcolor: 'white', p: 2, border: '1px solid #D5D9D9' }}>
      <Typography variant="h2">Email & message preferences</Typography>
      <FormControlLabel control={<Switch defaultChecked />} label="Order updates" />
      <FormControlLabel control={<Switch defaultChecked />} label="Deals and recommendations" />
      <FormControlLabel control={<Switch />} label="Seller promotions" />
    </Box>
  );
}
