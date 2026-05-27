import { List, ListItemButton, ListItemText, Paper } from '@mui/material';

export default function SearchSuggestions({ suggestions = [], onSelect }) {
  if (!suggestions.length) return null;
  return (
    <Paper sx={{ mt: 1 }}>
      <List dense>
        {suggestions.map((suggestion) => (
          <ListItemButton key={suggestion} onClick={() => onSelect(suggestion)}>
            <ListItemText primary={suggestion} />
          </ListItemButton>
        ))}
      </List>
    </Paper>
  );
}
