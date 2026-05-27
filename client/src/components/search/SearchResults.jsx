import { Box, IconButton, Stack, Typography } from '@mui/material';
import GridViewIcon from '@mui/icons-material/GridView';
import ViewListIcon from '@mui/icons-material/ViewList';
import ProductGrid from '../product/ProductGrid.jsx';
import SortDropdown from './SortDropdown.jsx';

export default function SearchResults({ products, total, query, sort, onSort, mode, onMode }) {
  return (
    <Box sx={{ p: 2, flex: 1 }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} justifyContent="space-between" alignItems={{ sm: 'center' }} sx={{ mb: 2 }}>
        <Typography variant="h2">
          1-{Math.min(24, total)} of {total.toLocaleString('en-IN')} results {query ? `for "${query}"` : ''}
        </Typography>
        <Stack direction="row" spacing={1} alignItems="center">
          <SortDropdown value={sort} onChange={onSort} />
          <IconButton aria-label="Grid view" color={mode === 'grid' ? 'primary' : 'default'} onClick={() => onMode('grid')}><GridViewIcon /></IconButton>
          <IconButton aria-label="List view" color={mode === 'list' ? 'primary' : 'default'} onClick={() => onMode('list')}><ViewListIcon /></IconButton>
        </Stack>
      </Stack>
      <ProductGrid products={products} listMode={mode === 'list'} />
    </Box>
  );
}
