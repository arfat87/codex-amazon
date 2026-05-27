import { Box, Button, Grid, TextField, Typography } from '@mui/material';

export default function AddProduct() {
  return (
    <Box sx={{ bgcolor: 'white', p: 2, border: '1px solid #D5D9D9' }}>
      <Typography variant="h2" sx={{ mb: 2 }}>Add Product</Typography>
      <Grid container spacing={1.5}>
        {['Title', 'Brand', 'Category', 'Price', 'MRP', 'SKU', 'Stock quantity', 'Tags'].map((label) => (
          <Grid item xs={12} sm={6} key={label}><TextField fullWidth label={label} /></Grid>
        ))}
        <Grid item xs={12}><TextField fullWidth multiline minRows={4} label="Description" /></Grid>
      </Grid>
      <Button variant="contained" sx={{ mt: 2 }}>Save product</Button>
    </Box>
  );
}
