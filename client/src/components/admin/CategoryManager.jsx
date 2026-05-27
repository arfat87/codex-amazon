import { Box, Button, Stack, TextField, Typography } from '@mui/material';
import { categories } from '../../data/mockData.js';

export default function CategoryManager() {
  return (
    <Box>
      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
        <TextField label="New category" />
        <Button variant="contained">Add</Button>
      </Stack>
      {categories.map((category) => <Typography key={category.id} sx={{ py: 0.7 }}>{category.name}</Typography>)}
    </Box>
  );
}
