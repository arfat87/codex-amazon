import { Table, TableBody, TableCell, TableContainer, TableRow, Typography } from '@mui/material';

export default function TechnicalSpecs({ rows = [] }) {
  return (
    <TableContainer sx={{ mt: 2, border: '1px solid #D5D9D9' }}>
      <Typography variant="h2" sx={{ p: 1.5, pb: 0 }}>Technical Details</Typography>
      <Table size="small" aria-label="Technical specifications">
        <TableBody>
          {rows.map((row, index) => (
            <TableRow key={row.key} sx={{ bgcolor: index % 2 ? 'white' : '#F3F3F3' }}>
              <TableCell sx={{ fontWeight: 700, width: 180 }}>{row.key}</TableCell>
              <TableCell>{row.value}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
