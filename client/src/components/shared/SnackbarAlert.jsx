import { Alert } from '@mui/material';

export default function SnackbarAlert({ severity = 'info', children }) {
  return (
    <Alert severity={severity} variant="filled" sx={{ width: '100%' }}>
      {children}
    </Alert>
  );
}
