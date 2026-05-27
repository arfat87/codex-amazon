import { Box } from '@mui/material';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FilterSidebar from '../components/search/FilterSidebar.jsx';
import SearchResults from '../components/search/SearchResults.jsx';
import { products } from '../data/mockData.js';

const sortProducts = (items, sort) => {
  const copy = [...items];
  if (sort === 'price-asc') return copy.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') return copy.sort((a, b) => b.price - a.price);
  if (sort === 'rating') return copy.sort((a, b) => b.rating.average - a.rating.average);
  return copy;
};

export default function SearchPage() {
  const [params] = useSearchParams();
  const [mode, setMode] = useState('grid');
  const [filters, setFilters] = useState({ minPrice: 0, maxPrice: 100000, rating: 0, prime: false, sort: params.get('sort') || 'featured' });
  const query = params.get('q') || '';
  const category = params.get('category') || '';

  const result = useMemo(() => {
    const filtered = products.filter((product) => {
      const haystack = `${product.title} ${product.brand} ${product.category}`.toLowerCase();
      return (
        (!query || haystack.includes(query.toLowerCase())) &&
        (!category || product.category === category) &&
        product.price >= filters.minPrice &&
        product.price <= filters.maxPrice &&
        product.rating.average >= filters.rating &&
        (!filters.prime || product.isPrime)
      );
    });
    return sortProducts(filtered, filters.sort);
  }, [category, filters, query]);

  return (
    <Box className="amazon-page" sx={{ display: { md: 'flex' }, bgcolor: 'white', minHeight: '70vh' }}>
      <FilterSidebar filters={filters} onChange={(next) => setFilters((current) => ({ ...current, ...next }))} brands={[...new Set(products.map((item) => item.brand))]} />
      <SearchResults products={result} total={result.length} query={query} sort={filters.sort} onSort={(sort) => setFilters((current) => ({ ...current, sort }))} mode={mode} onMode={setMode} />
    </Box>
  );
}
