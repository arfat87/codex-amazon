import OrderHistory from '../account/OrderHistory.jsx';
import { orderSamples } from '../../data/mockData.js';

export default function OrderManagement() {
  return <OrderHistory orders={orderSamples} />;
}
