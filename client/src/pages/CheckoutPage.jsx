import { Box, Grid, Step, StepLabel, Stepper, Typography } from '@mui/material';
import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import AddressForm from '../components/checkout/AddressForm.jsx';
import DeliveryOptions from '../components/checkout/DeliveryOptions.jsx';
import PaymentForm from '../components/checkout/PaymentForm.jsx';
import OrderReview from '../components/checkout/OrderReview.jsx';
import PlaceOrderButton from '../components/checkout/PlaceOrderButton.jsx';
import { addOrder } from '../store/slices/orderSlice.js';
import { clearCart, selectCartSubtotal } from '../store/slices/cartSlice.js';

export default function CheckoutPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [address, setAddress] = useState(null);
  const [delivery, setDelivery] = useState('standard');
  const [payment, setPayment] = useState('UPI');
  const items = useSelector((state) => state.cart.items);
  const subtotal = useSelector(selectCartSubtotal);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const shipping = delivery === 'express' ? 99 : delivery === 'same-day' ? 149 : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + shipping + tax;

  const content = useMemo(() => {
    if (activeStep === 0) return <AddressForm onSubmit={(values) => { setAddress(values); setActiveStep(1); }} />;
    if (activeStep === 1) return <DeliveryOptions value={delivery} onChange={setDelivery} />;
    if (activeStep === 2) return <PaymentForm value={payment} onChange={setPayment} />;
    return <OrderReview items={items} subtotal={subtotal} delivery={shipping} tax={tax} />;
  }, [activeStep, delivery, items, payment, shipping, subtotal, tax]);

  const placeOrder = () => {
    const order = { id: `ORD-${Date.now()}`, placedAt: new Date().toISOString(), total, status: 'Arriving', deliveredAt: new Date(Date.now() + 5 * 86400000).toISOString(), shipTo: address?.fullName || 'Customer', items: items.map((item) => item.product) };
    dispatch(addOrder(order));
    dispatch(clearCart());
    enqueueSnackbar('Order placed successfully', { variant: 'success' });
    navigate('/order-confirmation');
  };

  return (
    <Box className="amazon-page section-pad">
      <Typography variant="h1" sx={{ mb: 2 }}>Checkout</Typography>
      <Stepper activeStep={activeStep} sx={{ bgcolor: 'white', p: 2, border: '1px solid #D5D9D9', mb: 2 }}>
        {['Address', 'Delivery', 'Payment', 'Review'].map((label) => <Step key={label}><StepLabel>{label}</StepLabel></Step>)}
      </Stepper>
      <Grid container spacing={2}>
        <Grid item xs={12} md={8}>{content}</Grid>
        <Grid item xs={12} md={4}>
          <OrderReview items={items} subtotal={subtotal} delivery={shipping} tax={tax} />
          {activeStep < 3 ? (
            <PlaceOrderButton total={total} onClick={() => setActiveStep((step) => step + 1)} disabled={!items.length} />
          ) : (
            <PlaceOrderButton total={total} onClick={placeOrder} disabled={!items.length} />
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
