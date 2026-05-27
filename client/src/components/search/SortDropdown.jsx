import { FormControl, MenuItem, Select } from '@mui/material';

export default function SortDropdown({ value, onChange }) {
  return (
    <FormControl size="small" sx={{ minWidth: 220 }}>
      <Select value={value} onChange={(event) => onChange(event.target.value)} aria-label="Sort results">
        <MenuItem value="featured">Featured</MenuItem>
        <MenuItem value="price-asc">Price: Low to High</MenuItem>
        <MenuItem value="price-desc">Price: High to Low</MenuItem>
        <MenuItem value="rating">Avg. Customer Review</MenuItem>
        <MenuItem value="newest">Newest Arrivals</MenuItem>
      </Select>
    </FormControl>
  );
}
