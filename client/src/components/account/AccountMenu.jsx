import { Box, Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const links = ['Your Orders', 'Buy Again', 'Your Profile', 'Prime Membership', 'Login & security', 'Address book', 'Saved credit & debit cards', 'Notifications', 'Help'];

export default function AccountMenu() {
  return (
    <Box sx={{ bgcolor: 'white', border: '1px solid #D5D9D9', p: 2 }}>
      <Typography variant="h3" sx={{ mb: 1 }}>Your Account</Typography>
      {links.map((link) => (
        <Link key={link} component={RouterLink} to={link === 'Your Orders' ? '/orders' : '/account'} display="block" underline="hover" sx={{ py: 0.8 }}>
          {link}
        </Link>
      ))}
    </Box>
  );
}
