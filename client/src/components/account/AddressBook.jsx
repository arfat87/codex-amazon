import { Box, Button, Typography } from '@mui/material';

export default function AddressBook() {
  return (
    <Box sx={{ bgcolor: 'white', p: 2, border: '1px solid #D5D9D9' }}>
      <Typography variant="h2">Address book</Typography>
      <Typography sx={{ my: 1 }}>Sk Arfat Ali, Kolkata 700001, West Bengal, India</Typography>
      <Button variant="outlined">Add address</Button>
    </Box>
  );
}
