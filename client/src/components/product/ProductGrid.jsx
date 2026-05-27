import { Grid } from '@mui/material';
import ProductCard from './ProductCard.jsx';

export default function ProductGrid({ products = [], listMode = false }) {
  return (
    <Grid container spacing={2}>
      {products.map((product) => (
        <Grid item key={product.id || product._id} xs={12} sm={listMode ? 12 : 6} md={listMode ? 12 : 4} lg={listMode ? 12 : 3} xl={listMode ? 12 : 2.4}>
          <ProductCard product={product} listMode={listMode} />
        </Grid>
      ))}
    </Grid>
  );
}
