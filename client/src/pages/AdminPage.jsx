import { Box, Typography } from '@mui/material';
import AdminDashboard from '../components/admin/AdminDashboard.jsx';

export default function AdminPage() {
  return (
    <Box className="amazon-page section-pad">
      <Typography variant="h1" sx={{ mb: 2 }}>Admin Dashboard</Typography>
      <AdminDashboard />
    </Box>
  );
}
