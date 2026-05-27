import { yupResolver } from '@hookform/resolvers/yup';
import { Box, Button, Link, TextField, Typography } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { registerSchema } from '../../utils/validators.js';
import { amazonColors } from '../../theme/amazonTheme.js';
import { useAuth } from '../../hooks/useAuth.js';

export default function RegisterForm() {
  const navigate = useNavigate();
  const { register: createAccount, status } = useAuth();
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(registerSchema) });

  const submit = async (values) => {
    await createAccount(values);
    navigate('/');
  };

  return (
    <Box component="form" onSubmit={handleSubmit(submit)} sx={{ display: 'grid', gap: 1.5 }}>
      <Typography variant="h1">Create account</Typography>
      <TextField label="Your name" {...register('name')} error={Boolean(errors.name)} helperText={errors.name?.message} />
      <TextField label="Email" {...register('email')} error={Boolean(errors.email)} helperText={errors.email?.message} />
      <TextField label="Password" type="password" {...register('password')} error={Boolean(errors.password)} helperText={errors.password?.message} />
      <Button type="submit" disabled={status === 'loading'} sx={{ bgcolor: amazonColors.amazonYellow, color: amazonColors.textPrimary, '&:hover': { bgcolor: amazonColors.amazonYellowHover } }}>
        Create your Amazon account
      </Button>
      <Typography variant="body2">
        Already have an account? <Link component={RouterLink} to="/signin">Sign in</Link>
      </Typography>
    </Box>
  );
}
