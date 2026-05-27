import { Box, FormControlLabel, Radio, RadioGroup, TextField, Typography } from '@mui/material';

const methods = ['UPI', 'Credit/Debit card', 'Net Banking', 'Amazon Pay balance', 'Cash on Delivery', 'EMI'];

export default function PaymentForm({ value, onChange }) {
  return (
    <Box sx={{ bgcolor: 'white', p: 2, border: '1px solid #D5D9D9' }}>
      <Typography variant="h2" sx={{ mb: 1 }}>Select a payment method</Typography>
      <RadioGroup value={value} onChange={(event) => onChange(event.target.value)}>
        {methods.map((method) => (
          <FormControlLabel key={method} value={method} control={<Radio />} label={method} />
        ))}
      </RadioGroup>
      {value === 'UPI' && <TextField fullWidth label="Enter UPI ID" placeholder="name@bank" sx={{ mt: 1 }} />}
      {value === 'Credit/Debit card' && (
        <Box sx={{ display: 'grid', gap: 1, mt: 1 }}>
          <TextField label="Card number" inputProps={{ inputMode: 'numeric' }} />
          <TextField label="Name on card" />
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
            <TextField label="MM/YY" />
            <TextField label="CVV" />
          </Box>
        </Box>
      )}
    </Box>
  );
}
