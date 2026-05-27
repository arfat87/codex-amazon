import { FormControl, MenuItem, Select } from '@mui/material';

export default function QuantitySelector({ value = 1, onChange, max = 10, label = 'Qty' }) {
  return (
    <FormControl size="small" sx={{ minWidth: 84 }}>
      <Select
        value={value}
        aria-label="Quantity"
        onChange={(event) => onChange(Number(event.target.value))}
        sx={{ borderRadius: 8, bgcolor: '#F0F2F2', height: 32, fontSize: 13 }}
      >
        {Array.from({ length: Math.max(1, max) }, (_, index) => index + 1).map((qty) => (
          <MenuItem key={qty} value={qty}>
            {label}: {qty}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
