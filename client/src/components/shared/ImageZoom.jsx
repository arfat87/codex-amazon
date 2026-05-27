import { useState } from 'react';
import { Box } from '@mui/material';

export default function ImageZoom({ src, alt }) {
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [zoomed, setZoomed] = useState(false);

  return (
    <Box
      role="img"
      aria-label={alt}
      onMouseEnter={() => setZoomed(true)}
      onMouseLeave={() => setZoomed(false)}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setPosition({
          x: ((event.clientX - rect.left) / rect.width) * 100,
          y: ((event.clientY - rect.top) / rect.height) * 100
        });
      }}
      sx={{
        aspectRatio: '1 / 1',
        border: '1px solid #D5D9D9',
        borderRadius: 1,
        backgroundImage: `url(${src})`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: `${position.x}% ${position.y}%`,
        backgroundSize: zoomed ? '180%' : 'contain',
        bgcolor: 'white',
        transition: 'background-size 160ms ease',
        cursor: 'zoom-in'
      }}
    />
  );
}
