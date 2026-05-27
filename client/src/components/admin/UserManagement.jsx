import { DataGrid } from '@mui/x-data-grid';

const rows = [
  { id: 'u1', name: 'Admin User', email: 'admin@test.com', role: 'admin', status: 'Active' },
  { id: 'u2', name: 'Seller User', email: 'seller@test.com', role: 'seller', status: 'Active' },
  { id: 'u3', name: 'Customer User', email: 'user@test.com', role: 'customer', status: 'Active' }
];

export default function UserManagement() {
  return <DataGrid autoHeight rows={rows} columns={[{ field: 'name', headerName: 'Name', flex: 1 }, { field: 'email', headerName: 'Email', flex: 1 }, { field: 'role', headerName: 'Role', width: 130, editable: true }, { field: 'status', headerName: 'Status', width: 130 }]} />;
}
