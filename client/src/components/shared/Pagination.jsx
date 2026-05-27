import { Box, Pagination as MuiPagination } from '@mui/material';

export default function Pagination({ page, count, onChange }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
      <MuiPagination
        page={page}
        count={count}
        onChange={(_, value) => onChange(value)}
        shape="rounded"
        color="primary"
        siblingCount={1}
      />
    </Box>
  );
}
