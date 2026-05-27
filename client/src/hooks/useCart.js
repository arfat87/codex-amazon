import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSnackbar } from 'notistack';
import { addToCart, removeFromCart, selectCartCount, selectCartSubtotal, updateQuantity } from '../store/slices/cartSlice.js';

export const useCart = () => {
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const items = useSelector((state) => state.cart.items);
  const count = useSelector(selectCartCount);
  const subtotal = useSelector(selectCartSubtotal);

  return useMemo(
    () => ({
      items,
      count,
      subtotal,
      add(product, quantity = 1) {
        dispatch(addToCart({ product, quantity }));
        enqueueSnackbar('Added to cart', { variant: 'success' });
      },
      remove(id) {
        dispatch(removeFromCart(id));
        enqueueSnackbar('Removed from cart', { variant: 'info' });
      },
      update(id, quantity) {
        dispatch(updateQuantity({ id, quantity }));
      }
    }),
    [count, dispatch, enqueueSnackbar, items, subtotal]
  );
};
