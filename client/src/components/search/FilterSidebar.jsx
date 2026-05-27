import { Accordion, AccordionDetails, AccordionSummary, Box, Checkbox, FormControlLabel, Slider, Switch, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import StarRating from '../shared/StarRating.jsx';

export default function FilterSidebar({ filters, onChange, brands = [] }) {
  return (
    <Box sx={{ bgcolor: 'white', p: 2, borderRight: { md: '1px solid #D5D9D9' }, minWidth: 260 }}>
      <Typography variant="h3" sx={{ mb: 1 }}>Filters</Typography>
      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>Price</AccordionSummary>
        <AccordionDetails>
          <Slider value={[filters.minPrice, filters.maxPrice]} min={0} max={100000} step={1000} onChange={(_, value) => onChange({ minPrice: value[0], maxPrice: value[1] })} />
          <Typography variant="body2">₹{filters.minPrice.toLocaleString('en-IN')} - ₹{filters.maxPrice.toLocaleString('en-IN')}</Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>Customer Review</AccordionSummary>
        <AccordionDetails>
          {[4, 3, 2, 1].map((rating) => (
            <Box key={rating} onClick={() => onChange({ rating })} sx={{ py: 0.5, cursor: 'pointer' }}>
              <StarRating value={rating} /> <Typography component="span" variant="body2">& up</Typography>
            </Box>
          ))}
        </AccordionDetails>
      </Accordion>
      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>Brand</AccordionSummary>
        <AccordionDetails>
          {brands.map((brand) => (
            <FormControlLabel key={brand} control={<Checkbox size="small" />} label={brand} />
          ))}
        </AccordionDetails>
      </Accordion>
      <FormControlLabel control={<Switch checked={filters.prime} onChange={(event) => onChange({ prime: event.target.checked })} />} label="Prime Eligible" />
      <FormControlLabel control={<Switch />} label="New Arrivals" />
      <FormControlLabel control={<Checkbox />} label="Get it tomorrow" />
    </Box>
  );
}
