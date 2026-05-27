import { useMemo, useState } from 'react';
import {
  Badge,
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  InputBase,
  List,
  ListItemButton,
  ListItemText,
  Menu,
  MenuItem,
  Select,
  Typography
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { amazonColors } from '../../theme/amazonTheme.js';
import { categories, products } from '../../data/mockData.js';
import { selectCartCount } from '../../store/slices/cartSlice.js';
import { setAddressModalOpen } from '../../store/slices/uiSlice.js';
import SubNavbar from './SubNavbar.jsx';
import MegaMenu from './MegaMenu.jsx';
import { useAuth } from '../../hooks/useAuth.js';

export default function Navbar() {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [accountAnchor, setAccountAnchor] = useState(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const count = useSelector(selectCartCount);
  const addressOpen = useSelector((state) => state.ui.addressModalOpen);
  const { user, logout } = useAuth();

  const suggestions = useMemo(() => {
    if (!query.trim()) return ['wireless headphones', 'running shoes', 'air fryer', 'kindle paperwhite'];
    return products
      .filter((product) => product.title.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 5)
      .map((product) => product.title);
  }, [query]);

  const submitSearch = (value = query) => {
    const params = new URLSearchParams();
    if (value.trim()) params.set('q', value.trim());
    if (category !== 'all') params.set('category', category);
    navigate(`/search?${params.toString()}`);
  };

  return (
    <>
      <Box sx={{ position: 'sticky', top: 0, zIndex: (theme) => theme.zIndex.appBar }}>
        <Box
          sx={{
            bgcolor: amazonColors.darkNav,
            color: 'white',
            minHeight: 60,
            display: 'grid',
            gridTemplateColumns: { xs: 'auto 1fr auto', md: 'auto auto minmax(260px, 1fr) auto' },
            gap: 1,
            alignItems: 'center',
            px: { xs: 1, sm: 1.5 }
          }}
        >
          <Box component={Link} to="/" sx={{ px: 1, py: 0.5, '&:hover': { outline: '1px solid white' } }}>
            <Typography sx={{ color: 'white', fontSize: 28, fontWeight: 800, lineHeight: 1 }}>
              amazon<span style={{ color: amazonColors.primaryOrange }}>.</span>
            </Typography>
          </Box>

          <Button
            onClick={() => dispatch(setAddressModalOpen(true))}
            startIcon={<LocationOnOutlinedIcon />}
            sx={{ color: 'white', display: { xs: 'none', md: 'flex' }, justifyContent: 'flex-start', lineHeight: 1.1, '&:hover': { outline: '1px solid white' } }}
          >
            <Box sx={{ textAlign: 'left' }}>
              <Typography sx={{ fontSize: 12, color: '#ccc' }}>Deliver to</Typography>
              <Typography sx={{ fontSize: 14, fontWeight: 700 }}>Kolkata 700001</Typography>
            </Box>
          </Button>

          <Box
            component="form"
            onSubmit={(event) => {
              event.preventDefault();
              submitSearch();
            }}
            sx={{ display: 'flex', height: 42, position: 'relative', gridColumn: { xs: '1 / -1', md: 'auto' }, order: { xs: 4, md: 0 } }}
          >
            <Select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              sx={{
                width: 112,
                bgcolor: '#E6E6E6',
                borderRadius: '4px 0 0 4px',
                '& fieldset': { border: 0 },
                '& .MuiSelect-select': { py: 1.1, fontSize: 13 }
              }}
            >
              <MenuItem value="all">All</MenuItem>
              {categories.map((item) => (
                <MenuItem key={item.id} value={item.slug}>
                  {item.name}
                </MenuItem>
              ))}
            </Select>
            <InputBase
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search Amazon.in"
              inputProps={{ 'aria-label': 'Search Amazon' }}
              sx={{ bgcolor: 'white', color: amazonColors.textPrimary, px: 1.5, flex: 1, fontSize: 17 }}
            />
            <IconButton
              type="submit"
              aria-label="Search"
              sx={{ bgcolor: amazonColors.primaryOrange, borderRadius: '0 4px 4px 0', width: 52, '&:hover': { bgcolor: amazonColors.hoverOrange } }}
            >
              <SearchIcon sx={{ color: amazonColors.textPrimary, fontSize: 28 }} />
            </IconButton>
            {document.activeElement?.tagName === 'INPUT' && suggestions.length > 0 && (
              <List sx={{ position: 'absolute', top: 44, left: 112, right: 52, bgcolor: 'white', color: amazonColors.textPrimary, zIndex: 4, boxShadow: 3 }}>
                {suggestions.map((item) => (
                  <ListItemButton key={item} dense onMouseDown={() => submitSearch(item)}>
                    <SearchIcon fontSize="small" sx={{ mr: 1, color: amazonColors.textSecondary }} />
                    <ListItemText primary={item} primaryTypographyProps={{ fontSize: 14 }} />
                  </ListItemButton>
                ))}
              </List>
            )}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, justifyContent: 'flex-end' }}>
            <Button
              onMouseEnter={(event) => setAccountAnchor(event.currentTarget)}
              onClick={() => navigate(user ? '/account' : '/signin')}
              endIcon={<ArrowDropDownIcon />}
              sx={{ color: 'white', display: { xs: 'none', sm: 'inline-flex' }, textAlign: 'left', '&:hover': { outline: '1px solid white' } }}
            >
              <Box>
                <Typography sx={{ fontSize: 12, lineHeight: 1 }}>Hello, {user?.name?.split(' ')[0] || 'sign in'}</Typography>
                <Typography sx={{ fontSize: 14, fontWeight: 700, lineHeight: 1.1 }}>Account & Lists</Typography>
              </Box>
            </Button>
            <Button component={Link} to="/orders" sx={{ color: 'white', display: { xs: 'none', md: 'inline-flex' }, '&:hover': { outline: '1px solid white' } }}>
              <Box>
                <Typography sx={{ fontSize: 12, lineHeight: 1 }}>Returns</Typography>
                <Typography sx={{ fontSize: 14, fontWeight: 700, lineHeight: 1.1 }}>& Orders</Typography>
              </Box>
            </Button>
            <IconButton component={Link} to="/cart" aria-label="Cart" sx={{ color: 'white', px: 1, '&:hover': { outline: '1px solid white' } }}>
              <Badge badgeContent={count} color="primary">
                <ShoppingCartOutlinedIcon sx={{ fontSize: 34 }} />
              </Badge>
              <Typography sx={{ ml: 0.5, fontSize: 14, fontWeight: 700, display: { xs: 'none', sm: 'block' } }}>Cart</Typography>
            </IconButton>
          </Box>
        </Box>
        <SubNavbar />
        <Box sx={{ bgcolor: '#37475A', color: 'white', textAlign: 'center', py: 0.8, fontSize: 13 }}>
          Free delivery on orders over ₹499. Prime members get fast one-day delivery on eligible products.
        </Box>
      </Box>

      <Menu anchorEl={accountAnchor} open={Boolean(accountAnchor)} onClose={() => setAccountAnchor(null)} MenuListProps={{ onMouseLeave: () => setAccountAnchor(null) }}>
        <MenuItem component={Link} to={user ? '/account' : '/signin'}>{user ? 'Your Account' : 'Sign in'}</MenuItem>
        <MenuItem component={Link} to="/wishlist">Your Wish List</MenuItem>
        <MenuItem component={Link} to="/seller">Seller Dashboard</MenuItem>
        {user && <MenuItem onClick={logout}>Sign out</MenuItem>}
      </Menu>
      <Dialog open={addressOpen} onClose={() => dispatch(setAddressModalOpen(false))} maxWidth="xs" fullWidth>
        <DialogTitle>Choose your location</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Select a delivery address to see accurate delivery options and product availability.
          </Typography>
          <Button fullWidth variant="contained" onClick={() => dispatch(setAddressModalOpen(false))}>
            Use current Kolkata address
          </Button>
        </DialogContent>
      </Dialog>
      <MegaMenu />
    </>
  );
}
