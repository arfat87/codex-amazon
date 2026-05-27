import { Box } from '@mui/material';
import { useState } from 'react';
import ImageZoom from '../shared/ImageZoom.jsx';

export default function ProductImageGallery({ images = [], title }) {
  const [selected, setSelected] = useState(images[0]);

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: '70px 1fr', gap: 2, position: 'sticky', top: 150 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        {images.map((image) => (
          <Box
            key={image}
            component="button"
            type="button"
            onClick={() => setSelected(image)}
            aria-label={`View ${title}`}
            sx={{
              width: 62,
              height: 62,
              border: selected === image ? '2px solid #FF9900' : '1px solid #D5D9D9',
              bgcolor: 'white',
              borderRadius: 1,
              backgroundImage: `url(${image})`,
              backgroundSize: 'contain',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
              cursor: 'pointer'
            }}
          />
        ))}
        <Box sx={{ border: '1px solid #D5D9D9', borderRadius: 1, p: 1, textAlign: 'center', bgcolor: 'white', fontSize: 12 }}>360°</Box>
      </Box>
      <ImageZoom src={selected} alt={title} />
    </Box>
  );
}
