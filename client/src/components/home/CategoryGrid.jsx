import { Box, Card, CardContent, CardMedia, Grid, Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { categories } from '../../data/mockData.js';

export default function CategoryGrid() {
  return (
    <Grid container spacing={2} sx={{ mt: { xs: -4, md: -10 }, position: 'relative', zIndex: 2 }}>
      {categories.slice(0, 8).map((category) => (
        <Grid item xs={12} sm={6} md={3} key={category.id}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h2" sx={{ mb: 1 }}>{category.name}</Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
                {[0, 1, 2, 3].map((index) => (
                  <CardMedia
                    key={index}
                    image={category.image}
                    title={category.name}
                    sx={{ height: 102, bgcolor: '#f7f7f7', backgroundSize: 'cover', borderRadius: 0.5 }}
                  />
                ))}
              </Box>
              <Link component={RouterLink} to={`/category/${category.slug}`} underline="hover" sx={{ display: 'inline-block', mt: 1.5, fontSize: 13 }}>
                See more
              </Link>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
