import { IconButton, Tooltip } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useDispatch, useSelector } from 'react-redux';
import { useSnackbar } from 'notistack';
import { addToWishlist, removeFromWishlist } from '../../store/slices/wishlistSlice.js';
import { amazonColors } from '../../theme/amazonTheme.js';

export default function WishlistButton({ productId }) {
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const inWishlist = useSelector((state) => state.wishlist.lists[0]?.productIds.includes(productId));

  return (
    <Tooltip title={inWishlist ? 'Remove from list' : 'Add to list'}>
      <IconButton
        aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          if (inWishlist) {
            dispatch(removeFromWishlist({ productId }));
            enqueueSnackbar('Removed from wishlist', { variant: 'info' });
          } else {
            dispatch(addToWishlist({ productId }));
            enqueueSnackbar('Added to wishlist', { variant: 'success' });
          }
        }}
      >
        {inWishlist ? <FavoriteIcon sx={{ color: amazonColors.errorRed }} /> : <FavoriteBorderIcon />}
      </IconButton>
    </Tooltip>
  );
}
