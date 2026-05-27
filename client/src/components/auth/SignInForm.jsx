import { yupResolver } from '@hookform/resolvers/yup';
import { Box, Button, Link, TextField, Typography } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { signInSchema } from '../../utils/validators.js';
import { amazonColors } from '../../theme/amazonTheme.js';
import { useAuth } from '../../hooks/useAuth.js';

export default function SignInForm() {
  const navigate = useNavigate();
  const { login, status } = useAuth();
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(signInSchema), defaultValues: { email: 'user@test.com', password: 'User@123' } });

  const submit = async (values) => {
    await login(values);
    navigate('/');
  };

  return (
    <Box component="form" onSubmit={handleSubmit(submit)} sx={{ display: 'grid', gap: 1.5 }}>
      <Typography variant="h1">Sign in</Typography>
      <TextField label="Email" {...register('email')} error={Boolean(errors.email)} helperText={errors.email?.message} />
      <TextField label="Password" type="password" {...register('password')} error={Boolean(errors.password)} helperText={errors.password?.message} />
      <Button type="submit" disabled={status === 'loading'} sx={{ bgcolor: amazonColors.amazonYellow, color: amazonColors.textPrimary, '&:hover': { bgcolor: amazonColors.amazonYellowHover } }}>
        Continue
      </Button>
      <Typography variant="body2">
        New to Amazon Clone? <Link component={RouterLink} to="/register">Create your account</Link>
      </Typography>
    </Box>
  );
}
