import { Box, Card, CardContent, Grid, Tab, Tabs, Typography } from '@mui/material';
import { useState } from 'react';
import UserManagement from './UserManagement.jsx';
import ProductModeration from './ProductModeration.jsx';
import OrderManagement from './OrderManagement.jsx';
import CategoryManager from './CategoryManager.jsx';
import Analytics from './Analytics.jsx';

const kpis = ['Total Users 12,452', 'Total Products 4,831', 'Total Orders 25,004', 'Total Revenue ₹2.4Cr'];

export default function AdminDashboard() {
  const [tab, setTab] = useState(0);
  const panels = [<UserManagement />, <ProductModeration />, <OrderManagement />, <CategoryManager />, <Analytics />];

  return (
    <Grid container spacing={2}>
      {kpis.map((kpi) => (
        <Grid item xs={12} sm={6} md={3} key={kpi}><Card><CardContent><Typography variant="h3">{kpi}</Typography></CardContent></Card></Grid>
      ))}
      <Grid item xs={12}>
        <Card>
          <Tabs value={tab} onChange={(_, value) => setTab(value)} variant="scrollable">
            {['Users', 'Products', 'Orders', 'Categories', 'Analytics'].map((label) => <Tab key={label} label={label} />)}
          </Tabs>
          <Box sx={{ p: 2 }}>{panels[tab]}</Box>
        </Card>
      </Grid>
    </Grid>
  );
}
