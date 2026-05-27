import { http } from './http.js';
import { products, categories } from '../../data/mockData.js';

const filterProducts = (params = {}) => {
  const query = (params.search || params.q || '').toLowerCase();
  return products.filter((product) => {
    const matchesQuery = !query || `${product.title} ${product.brand} ${product.category}`.toLowerCase().includes(query);
    const matchesCategory = !params.category || product.category === params.category;
    const matchesPrime = !params.prime || product.isPrime;
    return matchesQuery && matchesCategory && matchesPrime;
  });
};

export const productApi = {
  list: async (params) => {
    try {
      return (await http.get('/products', { params })).data;
    } catch {
      const filtered = filterProducts(params);
      return { products: filtered, total: filtered.length, page: 1, pages: 1 };
    }
  },
  detail: async (idOrSlug) => {
    try {
      return (await http.get(`/products/${idOrSlug}`)).data;
    } catch {
      return { product: products.find((item) => item.id === idOrSlug || item.slug === idOrSlug) || products[0] };
    }
  },
  related: async (id) => {
    try {
      return (await http.get(`/products/${id}/related`)).data;
    } catch {
      return { products: products.filter((item) => item.id !== id).slice(0, 6) };
    }
  },
  search: async (params) => {
    try {
      return (await http.get('/search', { params })).data;
    } catch {
      const filtered = filterProducts(params);
      return {
        products: filtered,
        total: filtered.length,
        facets: {
          brands: [...new Set(filtered.map((item) => item.brand))],
          ratings: [4, 3, 2, 1],
          priceRange: { min: 0, max: Math.max(...filtered.map((item) => item.price), 1000) }
        }
      };
    }
  },
  categories: async () => {
    try {
      return (await http.get('/categories')).data;
    } catch {
      return { categories };
    }
  }
};
