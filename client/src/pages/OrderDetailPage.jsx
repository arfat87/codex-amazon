import { Box } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import OrderDetail from '../components/account/OrderDetail.jsx';
import TrackOrder from '../components/account/TrackOrder.jsx';

export default function OrderDetailPage() {
  const { id } = useParams();
  const order = useSelector((state) => state.orders.items.find((item) => item.id === id) || state.orders.items[0]);
  return (
    <Box className="amazon-page section-pad">
      <OrderDetail order={order} />
      <TrackOrder status={order?.status === 'Delivered' ? 'delivered' : 'shipped'} />
    </Box>
  );
}
