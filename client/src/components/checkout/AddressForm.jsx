import { yupResolver } from '@hookform/resolvers/yup';
import { Box, Button, Grid, MenuItem, TextField, Typography } from '@mui/material';
import { useForm } from 'react-hook-form';
import { addressSchema } from '../../utils/validators.js';
import { amazonColors } from '../../theme/amazonTheme.js';

export default function AddressForm({ onSubmit }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(addressSchema),
    defaultValues: { country: 'India', state: 'West Bengal', city: 'Kolkata', type: 'home' }
  });

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ bgcolor: 'white', p: 2, border: '1px solid #D5D9D9' }}>
      <Typography variant="h2" sx={{ mb: 2 }}>Add a new address</Typography>
      <Grid container spacing={1.5}>
        {[
          ['fullName', 'Full name'], ['phone', 'Phone number'], ['pinCode', 'PIN code'], ['line1', 'House / Flat / Building'],
          ['area', 'Area / Street'], ['landmark', 'Landmark'], ['city', 'City'], ['state', 'State'], ['country', 'Country']
        ].map(([name, label]) => (
          <Grid item xs={12} sm={name === 'line1' || name === 'area' ? 12 : 6} key={name}>
            <TextField fullWidth label={label} {...register(name)} error={Boolean(errors[name])} helperText={errors[name]?.message} />
          </Grid>
        ))}
        <Grid item xs={12} sm={6}>
          <TextField select fullWidth label="Address type" defaultValue="home" {...register('type')}>
            <MenuItem value="home">Home</MenuItem>
            <MenuItem value="work">Work</MenuItem>
            <MenuItem value="other">Other</MenuItem>
          </TextField>
        </Grid>
      </Grid>
      <Button type="submit" sx={{ mt: 2, bgcolor: amazonColors.buyOrange, color: amazonColors.textPrimary, '&:hover': { bgcolor: amazonColors.buyOrangeHover } }}>
        Use this address
      </Button>
    </Box>
  );
}
