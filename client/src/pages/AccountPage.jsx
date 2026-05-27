import { Box, Grid, Stack, Typography } from '@mui/material';
import AccountMenu from '../components/account/AccountMenu.jsx';
import AddressBook from '../components/account/AddressBook.jsx';
import PaymentMethods from '../components/account/PaymentMethods.jsx';
import ProfileSettings from '../components/account/ProfileSettings.jsx';
import NotificationPrefs from '../components/account/NotificationPrefs.jsx';

export default function AccountPage() {
  return (
    <Box className="amazon-page section-pad">
      <Typography variant="h1" sx={{ mb: 2 }}>Your Account</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={3}><AccountMenu /></Grid>
        <Grid item xs={12} md={9}>
          <Stack spacing={2}>
            <ProfileSettings />
            <AddressBook />
            <PaymentMethods />
            <NotificationPrefs />
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
