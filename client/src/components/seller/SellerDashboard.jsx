import { Card, CardContent, Grid, Typography } from '@mui/material';
import SalesChart from './SalesChart.jsx';
import ProductManager from './ProductManager.jsx';
import SellerOrders from './SellerOrders.jsx';

const cards = ['Revenue today ₹42,000', 'Pending orders 18', 'Delivered 246', 'Returned 4'];

export default function SellerDashboard() {
  return (
    <Grid container spacing={2}>
      {cards.map((card) => (
        <Grid item xs={12} sm={6} md={3} key={card}>
          <Card><CardContent><Typography variant="h3">{card}</Typography></CardContent></Card>
        </Grid>
      ))}
      <Grid item xs={12} md={7}><Card><CardContent><Typography variant="h2">Revenue over time</Typography><SalesChart /></CardContent></Card></Grid>
      <Grid item xs={12} md={5}><SellerOrders /></Grid>
      <Grid item xs={12}><ProductManager /></Grid>
    </Grid>
  );
}
