import { Box, Button, Stack, Typography } from '@mui/material';
import InventoryTable from './InventoryTable.jsx';

export default function ProductManager() {
  return (
    <Box sx={{ bgcolor: 'white', p: 2, border: '1px solid #D5D9D9' }}>
      <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
        <Typography variant="h2">Product Management</Typography>
        <Button variant="contained">Add Product</Button>
      </Stack>
      <InventoryTable />
    </Box>
  );
}
