import { Breadcrumbs as MuiBreadcrumbs, Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function Breadcrumbs({ items = [] }) {
  return (
    <MuiBreadcrumbs aria-label="breadcrumb" sx={{ fontSize: 12, mb: 1 }}>
      <Link component={RouterLink} to="/" underline="hover">
        Home
      </Link>
      {items.map((item, index) =>
        item.to && index < items.length - 1 ? (
          <Link key={item.label} component={RouterLink} to={item.to} underline="hover">
            {item.label}
          </Link>
        ) : (
          <Typography key={item.label} color="text.secondary" fontSize={12}>
            {item.label}
          </Typography>
        )
      )}
    </MuiBreadcrumbs>
  );
}
