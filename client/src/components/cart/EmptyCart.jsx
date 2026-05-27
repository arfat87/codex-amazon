import { Box, Button, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { amazonColors } from '../../theme/amazonTheme.js';

export default function EmptyCart() {
  return (
    <Box sx={{ bgcolor: 'white', p: 4, display: 'flex', gap: 3, alignItems: 'center', border: '1px solid #D5D9D9' }}>
      <ShoppingCartOutlinedIcon sx={{ fontSize: 96, color: '#D5D9D9' }} />
      <Box>
        <Typography variant="h1">Your Amazon Cart is empty</Typography>
        <Typography sx={{ my: 1 }}>Shop today’s deals and discover products recommended for you.</Typography>
        <Button component={RouterLink} to="/" sx={{ bgcolor: amazonColors.amazonYellow, color: amazonColors.textPrimary, '&:hover': { bgcolor: amazonColors.amazonYellowHover } }}>
          Continue shopping
        </Button>
      </Box>
    </Box>
  );
}
