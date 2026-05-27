import { Box, Button, Typography } from '@mui/material';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { heroSlides } from '../../data/mockData.js';
import { amazonColors } from '../../theme/amazonTheme.js';

export default function HeroBanner() {
  return (
    <Box sx={{ position: 'relative', mx: 'auto', maxWidth: 1500 }}>
      <Swiper modules={[Navigation, Pagination, Autoplay]} navigation pagination={{ clickable: true }} autoplay={{ delay: 4500 }} loop>
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <Box
              sx={{
                height: { xs: 280, md: 420 },
                backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0) 56%, ${amazonColors.pageBackground} 100%), url(${slide.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'flex-start',
                px: { xs: 2, md: 8 },
                pt: { xs: 4, md: 7 }
              }}
            >
              <Box sx={{ color: 'white', textShadow: '0 2px 12px rgba(0,0,0,0.45)', maxWidth: 540 }}>
                <Typography sx={{ fontSize: { xs: 32, md: 52 }, fontWeight: 800, lineHeight: 1 }}>
                  {slide.title}
                </Typography>
                <Typography sx={{ mt: 1, fontSize: { xs: 16, md: 21 } }}>{slide.subtitle}</Typography>
                <Button sx={{ mt: 2, bgcolor: amazonColors.primaryOrange, color: amazonColors.textPrimary, '&:hover': { bgcolor: amazonColors.hoverOrange } }}>
                  Shop now
                </Button>
              </Box>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}
