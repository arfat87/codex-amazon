import { DataGrid } from '@mui/x-data-grid';
import { products } from '../../data/mockData.js';

const rows = products.map((product) => ({ id: product.id, title: product.title, sku: product.slug.toUpperCase().slice(0, 10), category: product.category, price: product.price, stock: product.stock, status: 'Active' }));
const columns = [
  { field: 'title', headerName: 'Title', flex: 1, minWidth: 260 },
  { field: 'sku', headerName: 'SKU', width: 130 },
  { field: 'category', headerName: 'Category', width: 140 },
  { field: 'price', headerName: 'Price', width: 120, editable: true },
  { field: 'stock', headerName: 'Stock', width: 110, editable: true },
  { field: 'status', headerName: 'Status', width: 120 }
];

export default function InventoryTable() {
  return <DataGrid autoHeight rows={rows} columns={columns} pageSizeOptions={[5, 10]} initialState={{ pagination: { paginationModel: { pageSize: 5 } } }} />;
}
