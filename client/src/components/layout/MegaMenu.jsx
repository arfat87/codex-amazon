import { Box, Divider, Drawer, IconButton, List, ListItemButton, ListItemText, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useDispatch, useSelector } from 'react-redux';
import { setMegaMenuOpen } from '../../store/slices/uiSlice.js';
import { amazonColors } from '../../theme/amazonTheme.js';

const sections = [
  { title: 'Digital Content & Devices', items: ['Amazon Music', 'Kindle E-readers & Books', 'Appstore for Android', 'Prime Video'] },
  { title: 'Shop By Department', items: ['Electronics', 'Computers', 'Smart Home', 'Arts & Crafts', 'See all'] },
  { title: 'Programs & Features', items: ['Today’s Deals', 'Gift Cards', 'Amazon Pay', 'Amazon Business', 'Sell on Amazon'] },
  { title: 'Help & Settings', items: ['Your Account', 'Customer Service', 'Sign in', 'Language Settings'] }
];

export default function MegaMenu() {
  const dispatch = useDispatch();
  const open = useSelector((state) => state.ui.megaMenuOpen);
  const user = useSelector((state) => state.auth.user);

  return (
    <Drawer open={open} onClose={() => dispatch(setMegaMenuOpen(false))} PaperProps={{ sx: { width: 365, maxWidth: '92vw' } }}>
      <Box sx={{ bgcolor: amazonColors.secondaryNav, color: 'white', px: 3, py: 1.8, display: 'flex', alignItems: 'center', gap: 1.2 }}>
        <AccountCircleIcon />
        <Typography variant="h3">Hello, {user?.name || 'sign in'}</Typography>
        <IconButton sx={{ color: 'white', ml: 'auto' }} onClick={() => dispatch(setMegaMenuOpen(false))} aria-label="Close menu">
          <CloseIcon />
        </IconButton>
      </Box>
      {sections.map((section) => (
        <Box key={section.title}>
          <Typography sx={{ px: 3, pt: 2, pb: 0.7, fontWeight: 700, fontSize: 18 }}>{section.title}</Typography>
          <List dense disablePadding>
            {section.items.map((item) => (
              <ListItemButton key={item} sx={{ px: 3, py: 1 }}>
                <ListItemText primary={item} primaryTypographyProps={{ fontSize: 14 }} />
                <ChevronRightIcon fontSize="small" />
              </ListItemButton>
            ))}
          </List>
          <Divider sx={{ my: 1 }} />
        </Box>
      ))}
    </Drawer>
  );
}
