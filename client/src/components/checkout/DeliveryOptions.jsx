import { Card, CardContent, Radio, Stack, Typography } from '@mui/material';
import { deliveryDate } from '../../utils/formatDate.js';
import { formatPrice } from '../../utils/formatPrice.js';

const options = [
  { id: 'standard', title: 'Standard Delivery', price: 0, days: 6 },
  { id: 'express', title: 'Express Delivery', price: 99, days: 2 },
  { id: 'same-day', title: 'Same Day Delivery', price: 149, days: 0 }
];

export default function DeliveryOptions({ value, onChange }) {
  return (
    <Stack spacing={1}>
      {options.map((option) => (
        <Card key={option.id} variant="outlined" sx={{ borderColor: value === option.id ? '#FF9900' : '#D5D9D9' }}>
          <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Radio checked={value === option.id} onChange={() => onChange(option.id)} />
            <div>
              <Typography fontWeight={700}>{option.title} - {option.price ? formatPrice(option.price) : 'FREE'}</Typography>
              <Typography variant="body2" color="text.secondary">Estimated delivery: {option.days === 0 ? 'Today by 10 PM' : deliveryDate(option.days)}</Typography>
            </div>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
}
