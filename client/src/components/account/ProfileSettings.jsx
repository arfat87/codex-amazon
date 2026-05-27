import { Box, Button, Grid, TextField, Typography } from '@mui/material';
import { useSelector } from 'react-redux';

export default function ProfileSettings() {
  const user = useSelector((state) => state.auth.user);
  return (
    <Box sx={{ bgcolor: 'white', p: 2, border: '1px solid #D5D9D9' }}>
      <Typography variant="h2" sx={{ mb: 2 }}>Profile settings</Typography>
      <Grid container spacing={1.5}>
        <Grid item xs={12} sm={6}><TextField fullWidth label="Name" defaultValue={user?.name || 'Sk Arfat Ali'} /></Grid>
        <Grid item xs={12} sm={6}><TextField fullWidth label="Email" defaultValue={user?.email || 'user@test.com'} /></Grid>
        <Grid item xs={12} sm={6}><TextField fullWidth label="Phone" defaultValue="9876543210" /></Grid>
      </Grid>
      <Button variant="contained" sx={{ mt: 2 }}>Save changes</Button>
    </Box>
  );
}
