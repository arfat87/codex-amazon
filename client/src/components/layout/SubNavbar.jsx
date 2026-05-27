import { Box, Button } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useDispatch } from 'react-redux';
import { setMegaMenuOpen } from '../../store/slices/uiSlice.js';
import { amazonColors } from '../../theme/amazonTheme.js';

const links = ["Today's Deals", 'Customer Service', 'Registry', 'Gift Cards', 'Sell', 'Amazon Pay', 'Prime', 'Books', 'Fashion'];

export default function SubNavbar() {
  const dispatch = useDispatch();

  return (
    <Box
      sx={{
        bgcolor: amazonColors.secondaryNav,
        color: 'white',
        height: 39,
        display: 'flex',
        alignItems: 'center',
        overflowX: 'auto',
        px: 1
      }}
    >
      <Button
        startIcon={<MenuIcon />}
        onClick={() => dispatch(setMegaMenuOpen(true))}
        sx={{ color: 'white', fontSize: 14, fontWeight: 700, minWidth: 72, '&:hover': { outline: '1px solid white' } }}
      >
        All
      </Button>
      {links.map((link) => (
        <Button key={link} sx={{ color: 'white', fontSize: 13, whiteSpace: 'nowrap', px: 1.2, '&:hover': { textDecoration: 'underline' } }}>
          {link}
        </Button>
      ))}
    </Box>
  );
}
