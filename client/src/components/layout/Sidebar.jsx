import { Box, Divider, Link, Typography } from '@mui/material';
import { categories } from '../../data/mockData.js';

export default function Sidebar({ title = 'Shop by Department' }) {
  return (
    <Box sx={{ bgcolor: 'white', border: '1px solid #D5D9D9', p: 2, borderRadius: 1 }}>
      <Typography variant="h3" sx={{ mb: 1 }}>
        {title}
      </Typography>
      <Divider sx={{ mb: 1 }} />
      {categories.map((category) => (
        <Link key={category.id} href={`/category/${category.slug}`} display="block" underline="hover" sx={{ py: 0.7, fontSize: 14 }}>
          {category.name}
        </Link>
      ))}
    </Box>
  );
}
