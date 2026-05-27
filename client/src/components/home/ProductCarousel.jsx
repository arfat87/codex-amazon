import { Box, IconButton, Typography } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { useRef } from 'react';
import ProductCard from '../product/ProductCard.jsx';

export default function ProductCarousel({ title, products = [], subtitle }) {
  const railRef = useRef(null);
  const scroll = (direction) => {
    railRef.current?.scrollBy({ left: direction * 680, behavior: 'smooth' });
  };

  return (
    <Box sx={{ bgcolor: 'white', my: 2, p: 2, border: '1px solid #D5D9D9' }}>
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 2, mb: 1.5 }}>
        <Typography variant="h2">{title}</Typography>
        {subtitle && <Typography variant="body2" color="text.secondary">{subtitle}</Typography>}
      </Box>
      <Box sx={{ position: 'relative' }}>
        <IconButton aria-label="Scroll left" onClick={() => scroll(-1)} sx={{ position: 'absolute', left: -12, top: '36%', zIndex: 1, bgcolor: 'white', boxShadow: 1 }}>
          <ChevronLeftIcon />
        </IconButton>
        <Box ref={railRef} sx={{ display: 'grid', gridAutoFlow: 'column', gridAutoColumns: { xs: '78%', sm: '42%', md: '25%', lg: '19%' }, gap: 1.5, overflowX: 'auto', pb: 1, scrollSnapType: 'x mandatory' }}>
          {products.map((product) => (
            <Box key={product.id} sx={{ scrollSnapAlign: 'start' }}>
              <ProductCard product={product} />
            </Box>
          ))}
        </Box>
        <IconButton aria-label="Scroll right" onClick={() => scroll(1)} sx={{ position: 'absolute', right: -12, top: '36%', zIndex: 1, bgcolor: 'white', boxShadow: 1 }}>
          <ChevronRightIcon />
        </IconButton>
      </Box>
    </Box>
  );
}
